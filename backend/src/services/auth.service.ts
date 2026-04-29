import { firebaseAuth, isFirebaseConfigured } from '../config/firebase';
import { pool } from '../config/database';
import jwt from 'jsonwebtoken';
import { logger } from '../utils/logger';

interface UserData {
  id: string;
  email: string;
  fullName?: string;
  emailVerified: boolean;
}

interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

export class AuthService {
  /**
   * Verify Firebase ID token and get user data
   */
  async verifyFirebaseToken(idToken: string): Promise<UserData> {
    try {
      if (!isFirebaseConfigured()) {
        throw new Error('Firebase is not configured. Please set up Firebase credentials in backend/.env file. See FIREBASE_SETUP.md for instructions.');
      }

      const decodedToken = await firebaseAuth.verifyIdToken(idToken);
      
      return {
        id: decodedToken.uid,
        email: decodedToken.email || '',
        fullName: decodedToken.name,
        emailVerified: decodedToken.email_verified || false,
      };
    } catch (error) {
      logger.error('Firebase token verification failed', { error });
      throw new Error('Invalid authentication token');
    }
  }

  /**
   * Create or update user in database
   */
  async createOrUpdateUser(userData: UserData): Promise<any> {
    const client = await pool.connect();
    
    try {
      // Check if user exists
      const existingUser = await client.query(
        'SELECT * FROM users WHERE id = $1',
        [userData.id]
      );

      if (existingUser.rows.length > 0) {
        // Update existing user
        const result = await client.query(
          `UPDATE users 
           SET email = $2, full_name = $3, email_verified = $4, last_login_at = NOW(), updated_at = NOW()
           WHERE id = $1
           RETURNING *`,
          [userData.id, userData.email, userData.fullName, userData.emailVerified]
        );
        
        logger.info('User updated', { userId: userData.id });
        return result.rows[0];
      } else {
        // Create new user
        const result = await client.query(
          `INSERT INTO users (id, email, full_name, email_verified, password_hash, last_login_at)
           VALUES ($1, $2, $3, $4, $5, NOW())
           RETURNING *`,
          [userData.id, userData.email, userData.fullName, userData.emailVerified, 'firebase_auth']
        );
        
        logger.info('New user created', { userId: userData.id });
        return result.rows[0];
      }
    } catch (error) {
      logger.error('Failed to create/update user', { error, userId: userData.id });
      throw error;
    } finally {
      client.release();
    }
  }

  /**
   * Generate JWT access and refresh tokens
   */
  generateTokens(userId: string, email: string): TokenPair {
    const accessTokenSecret = process.env.JWT_SECRET;
    const refreshTokenSecret = process.env.JWT_REFRESH_SECRET;

    if (!accessTokenSecret || !refreshTokenSecret) {
      throw new Error('JWT secrets not configured');
    }

    const accessToken = jwt.sign(
      { userId, email, type: 'access' },
      accessTokenSecret,
      { expiresIn: process.env.JWT_EXPIRES_IN || '15m' } as jwt.SignOptions
    );

    const refreshToken = jwt.sign(
      { userId, email, type: 'refresh' },
      refreshTokenSecret,
      { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '30d' } as jwt.SignOptions
    );

    return { accessToken, refreshToken };
  }

  /**
   * Verify JWT access token
   */
  verifyAccessToken(token: string): any {
    try {
      const secret = process.env.JWT_SECRET;
      if (!secret) {
        throw new Error('JWT secret not configured');
      }

      const decoded = jwt.verify(token, secret);
      return decoded;
    } catch (error) {
      logger.error('Access token verification failed', { error });
      throw new Error('Invalid or expired access token');
    }
  }

  /**
   * Verify JWT refresh token
   */
  verifyRefreshToken(token: string): any {
    try {
      const secret = process.env.JWT_REFRESH_SECRET;
      if (!secret) {
        throw new Error('JWT refresh secret not configured');
      }

      const decoded = jwt.verify(token, secret);
      return decoded;
    } catch (error) {
      logger.error('Refresh token verification failed', { error });
      throw new Error('Invalid or expired refresh token');
    }
  }

  /**
   * Get user by ID
   */
  async getUserById(userId: string): Promise<any> {
    const client = await pool.connect();
    
    try {
      const result = await client.query(
        'SELECT id, email, phone, full_name, business_name, language, email_verified, phone_verified, created_at, updated_at, last_login_at FROM users WHERE id = $1 AND deleted_at IS NULL',
        [userId]
      );

      if (result.rows.length === 0) {
        throw new Error('User not found');
      }

      return result.rows[0];
    } finally {
      client.release();
    }
  }

  /**
   * Update user profile
   */
  async updateUserProfile(userId: string, updates: { fullName?: string; businessName?: string; phone?: string; language?: string }): Promise<any> {
    const client = await pool.connect();
    
    try {
      const fields: string[] = [];
      const values: any[] = [];
      let paramIndex = 1;

      if (updates.fullName !== undefined) {
        fields.push(`full_name = $${paramIndex++}`);
        values.push(updates.fullName);
      }
      if (updates.businessName !== undefined) {
        fields.push(`business_name = $${paramIndex++}`);
        values.push(updates.businessName);
      }
      if (updates.phone !== undefined) {
        fields.push(`phone = $${paramIndex++}`);
        values.push(updates.phone);
      }
      if (updates.language !== undefined) {
        fields.push(`language = $${paramIndex++}`);
        values.push(updates.language);
      }

      if (fields.length === 0) {
        throw new Error('No fields to update');
      }

      fields.push(`updated_at = NOW()`);
      values.push(userId);

      const query = `UPDATE users SET ${fields.join(', ')} WHERE id = $${paramIndex} RETURNING *`;
      const result = await client.query(query, values);

      return result.rows[0];
    } finally {
      client.release();
    }
  }
}

export const authService = new AuthService();

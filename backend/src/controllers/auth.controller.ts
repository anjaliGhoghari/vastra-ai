import { Request, Response } from 'express';
import { authService } from '../services/auth.service';
import { logger } from '../utils/logger';
import { z } from 'zod';

// Validation schemas
const loginSchema = z.object({
  idToken: z.string().min(1, 'Firebase ID token is required'),
});

const refreshSchema = z.object({
  refreshToken: z.string().min(1, 'Refresh token is required'),
});

const updateProfileSchema = z.object({
  fullName: z.string().optional(),
  businessName: z.string().optional(),
  phone: z.string().optional(),
  language: z.string().optional(),
});

export class AuthController {
  /**
   * POST /api/v1/auth/login
   * Login with Firebase ID token
   */
  async login(req: Request, res: Response): Promise<void> {
    try {
      // Validate request body
      const { idToken } = loginSchema.parse(req.body);

      // Verify Firebase token
      const userData = await authService.verifyFirebaseToken(idToken);

      // Create or update user in database
      const user = await authService.createOrUpdateUser(userData);

      // Generate JWT tokens
      const tokens = authService.generateTokens(user.id, user.email);

      logger.info('User logged in successfully', { userId: user.id });

      res.status(200).json({
        success: true,
        data: {
          user: {
            id: user.id,
            email: user.email,
            fullName: user.full_name,
            businessName: user.business_name,
            language: user.language,
            emailVerified: user.email_verified,
            phoneVerified: user.phone_verified,
          },
          tokens: {
            accessToken: tokens.accessToken,
            refreshToken: tokens.refreshToken,
          },
        },
      });
    } catch (error: any) {
      logger.error('Login failed', { error });

      if (error instanceof z.ZodError) {
        res.status(400).json({
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Invalid request data',
            details: error.errors,
            retryable: false,
          },
          timestamp: new Date().toISOString(),
        });
        return;
      }

      res.status(401).json({
        error: {
          code: 'AUTHENTICATION_FAILED',
          message: error.message || 'Authentication failed',
          retryable: false,
        },
        timestamp: new Date().toISOString(),
      });
    }
  }

  /**
   * POST /api/v1/auth/register
   * Register with Firebase ID token (same as login for Firebase Auth)
   */
  async register(req: Request, res: Response): Promise<void> {
    // Registration is handled by Firebase on the client side
    // This endpoint is the same as login - it creates a user record on first login
    await this.login(req, res);
  }

  /**
   * POST /api/v1/auth/refresh
   * Refresh access token using refresh token
   */
  async refresh(req: Request, res: Response): Promise<void> {
    try {
      const { refreshToken } = refreshSchema.parse(req.body);

      // Verify refresh token
      const decoded = authService.verifyRefreshToken(refreshToken);

      // Get user to ensure they still exist
      const user = await authService.getUserById(decoded.userId);

      // Generate new tokens
      const tokens = authService.generateTokens(user.id, user.email);

      res.status(200).json({
        success: true,
        data: {
          tokens: {
            accessToken: tokens.accessToken,
            refreshToken: tokens.refreshToken,
          },
        },
      });
    } catch (error: any) {
      logger.error('Token refresh failed', { error });

      if (error instanceof z.ZodError) {
        res.status(400).json({
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Invalid request data',
            details: error.errors,
            retryable: false,
          },
          timestamp: new Date().toISOString(),
        });
        return;
      }

      res.status(401).json({
        error: {
          code: 'INVALID_REFRESH_TOKEN',
          message: 'Invalid or expired refresh token',
          retryable: false,
        },
        timestamp: new Date().toISOString(),
      });
    }
  }

  /**
   * POST /api/v1/auth/logout
   * Logout user (client should delete tokens)
   */
  async logout(req: Request, res: Response): Promise<void> {
    try {
      // In a more complex system, we would blacklist the token in Redis
      // For now, we rely on client-side token deletion
      
      logger.info('User logged out', { userId: req.user?.userId });

      res.status(200).json({
        success: true,
        message: 'Logged out successfully',
      });
    } catch (error) {
      logger.error('Logout failed', { error });
      res.status(500).json({
        error: {
          code: 'LOGOUT_FAILED',
          message: 'Failed to logout',
          retryable: true,
        },
        timestamp: new Date().toISOString(),
      });
    }
  }

  /**
   * GET /api/v1/auth/me
   * Get current user profile
   */
  async getProfile(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({
          error: {
            code: 'UNAUTHORIZED',
            message: 'Authentication required',
            retryable: false,
          },
          timestamp: new Date().toISOString(),
        });
        return;
      }

      const user = await authService.getUserById(req.user.userId);

      res.status(200).json({
        success: true,
        data: {
          user: {
            id: user.id,
            email: user.email,
            phone: user.phone,
            fullName: user.full_name,
            businessName: user.business_name,
            language: user.language,
            emailVerified: user.email_verified,
            phoneVerified: user.phone_verified,
            createdAt: user.created_at,
            updatedAt: user.updated_at,
            lastLoginAt: user.last_login_at,
          },
        },
      });
    } catch (error) {
      logger.error('Failed to get user profile', { error, userId: req.user?.userId });
      res.status(500).json({
        error: {
          code: 'PROFILE_FETCH_FAILED',
          message: 'Failed to retrieve user profile',
          retryable: true,
        },
        timestamp: new Date().toISOString(),
      });
    }
  }

  /**
   * PUT /api/v1/auth/profile
   * Update user profile
   */
  async updateProfile(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({
          error: {
            code: 'UNAUTHORIZED',
            message: 'Authentication required',
            retryable: false,
          },
          timestamp: new Date().toISOString(),
        });
        return;
      }

      const updates = updateProfileSchema.parse(req.body);
      const user = await authService.updateUserProfile(req.user.userId, updates);

      res.status(200).json({
        success: true,
        data: {
          user: {
            id: user.id,
            email: user.email,
            phone: user.phone,
            fullName: user.full_name,
            businessName: user.business_name,
            language: user.language,
            emailVerified: user.email_verified,
            phoneVerified: user.phone_verified,
          },
        },
      });
    } catch (error: any) {
      logger.error('Failed to update profile', { error, userId: req.user?.userId });

      if (error instanceof z.ZodError) {
        res.status(400).json({
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Invalid request data',
            details: error.errors,
            retryable: false,
          },
          timestamp: new Date().toISOString(),
        });
        return;
      }

      res.status(500).json({
        error: {
          code: 'PROFILE_UPDATE_FAILED',
          message: 'Failed to update user profile',
          retryable: true,
        },
        timestamp: new Date().toISOString(),
      });
    }
  }
}

export const authController = new AuthController();

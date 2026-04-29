import { Request, Response, NextFunction } from 'express';
import { authService } from '../services/auth.service';
import { logger } from '../utils/logger';

// Extend Express Request type to include user
declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: string;
        email: string;
      };
    }
  }
}

  /**
   * Middleware to verify JWT access token
   */
  export const authenticateToken = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const authHeader = req.headers.authorization;
      const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN
  
      if (!token) {
        res.status(401).json({
          error: {
            code: 'MISSING_TOKEN',
            message: 'Authentication token is required',
            retryable: false,
          },
          timestamp: new Date().toISOString(),
        });
        return;
      }
  
      const decoded = authService.verifyAccessToken(token);
      req.user = {
        userId: decoded.userId,
        email: decoded.email,
      };
  
      next();
    } catch (error) {
      logger.error('Authentication failed', { error });
      res.status(401).json({
        error: {
          code: 'INVALID_TOKEN',
          message: 'Invalid or expired authentication token',
          retryable: false,
        },
        timestamp: new Date().toISOString(),
      });
    }
  };
  
  /**
   * Optional authentication middleware - doesn't fail if no token
   */
  export const optionalAuth = async (
    req: Request,
    _res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const authHeader = req.headers.authorization;
      const token = authHeader && authHeader.split(' ')[1];
  
      if (token) {
        const decoded = authService.verifyAccessToken(token);
        req.user = {
          userId: decoded.userId,
          email: decoded.email,
        };
      }
  
      next();
    } catch (error) {
      // Continue without authentication
      next();
    }
  };

import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';

export interface ApiError extends Error {
  statusCode?: number;
  code?: string;
  details?: any;
  retryable?: boolean;
}

export const errorHandler = (
  err: ApiError,
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  const statusCode = err.statusCode || 500;
  const errorCode = err.code || 'INTERNAL_SERVER_ERROR';
  const message = err.message || 'An unexpected error occurred';

  // Log error
  logger.error('API Error', {
    statusCode,
    errorCode,
    message,
    path: req.path,
    method: req.method,
    stack: err.stack,
    details: err.details,
  });

  // Send error response
  res.status(statusCode).json({
    error: {
      code: errorCode,
      message,
      details: err.details,
      retryable: err.retryable || false,
      documentationUrl: `https://docs.vastraai.com/errors/${errorCode.toLowerCase()}`,
    },
    requestId: req.headers['x-request-id'] || 'unknown',
    timestamp: new Date().toISOString(),
  });
};

export class AppError extends Error implements ApiError {
  statusCode: number;
  code: string;
  details?: any;
  retryable: boolean;

  constructor(
    message: string,
    statusCode: number = 500,
    code: string = 'INTERNAL_SERVER_ERROR',
    details?: any,
    retryable: boolean = false
  ) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    this.retryable = retryable;
    Error.captureStackTrace(this, this.constructor);
  }
}

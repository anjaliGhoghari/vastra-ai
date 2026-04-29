import { Request, Response } from 'express';

export const notFoundHandler = (req: Request, res: Response) => {
  res.status(404).json({
    error: {
      code: 'NOT_FOUND',
      message: `Route ${req.method} ${req.path} not found`,
      retryable: false,
    },
    requestId: req.headers['x-request-id'] || 'unknown',
    timestamp: new Date().toISOString(),
  });
};

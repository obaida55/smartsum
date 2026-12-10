import type { NextFunction, Request, Response } from 'express';

export class AppError extends Error {
  readonly statusCode: number;
  readonly code: string;

  constructor(statusCode: number, code: string, message: string) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
  }
}

interface ExpressLikeError extends Error {
  statusCode?: number;
  status?: number;
  code?: string;
  type?: string;
}

export function notFoundHandler(_req: Request, res: Response): void {
  res.status(404).json({
    error: {
      code: 'NOT_FOUND',
      message: 'The requested endpoint does not exist.',
    },
  });
}

export function errorHandler(
  err: ExpressLikeError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: {
        code: err.code,
        message: err.message,
      },
    });
    return;
  }

  if (err.type === 'entity.too.large') {
    res.status(413).json({
      error: {
        code: 'PAYLOAD_TOO_LARGE',
        message: 'The request payload exceeds the maximum allowed size.',
      },
    });
    return;
  }

  if (err instanceof SyntaxError && (err.status === 400 || err.statusCode === 400)) {
    res.status(400).json({
      error: {
        code: 'INVALID_JSON',
        message: 'The request body contains invalid JSON.',
      },
    });
    return;
  }

  const statusCode = err.statusCode ?? 500;
  const code = err.code ?? 'INTERNAL_SERVER_ERROR';
  const message =
    statusCode >= 500
      ? 'An unexpected server error occurred.'
      : err.message || 'Request could not be processed.';

  if (statusCode >= 500) {
    console.error(`[Server Error] ${code}: ${err.name}`);
  }

  res.status(statusCode).json({
    error: {
      code,
      message,
    },
  });
}

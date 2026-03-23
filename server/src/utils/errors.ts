import { Response } from 'express';
import { Prisma } from '@prisma/client';

export class AppError extends Error {
  statusCode: number;
  isOperational: boolean;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

export const handlePrismaError = (error: any, res: Response) => {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    switch (error.code) {
      case 'P2002':
        // Unique constraint violation
        const field = error.meta?.target as string[];
        const fieldName = field?.[0] || 'field';
        return res.status(409).json({
          error: 'Conflict',
          message: `${fieldName} already exists`,
        });
      
      case 'P2025':
        // Record not found
        return res.status(404).json({
          error: 'Not Found',
          message: 'Requested resource not found',
        });
      
      case 'P2003':
        // Foreign key constraint violation
        return res.status(400).json({
          error: 'Bad Request',
          message: 'Invalid reference to related resource',
        });
      
      default:
        console.error('Prisma error:', error);
        return res.status(500).json({
          error: 'Database Error',
          message: 'An error occurred while processing your request',
        });
    }
  }

  if (error instanceof Prisma.PrismaClientValidationError) {
    return res.status(400).json({
      error: 'Validation Error',
      message: 'Invalid data provided',
    });
  }

  throw error; // Re-throw if it's not a Prisma error
};

export const sendErrorResponse = (res: Response, error: any) => {
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      error: error.message,
      message: error.message,
    });
  }

  try {
    handlePrismaError(error, res);
  } catch {
    console.error('Unexpected error:', error);
    return res.status(500).json({
      error: 'Internal Server Error',
      message: 'An unexpected error occurred',
    });
  }
};

// Common error responses
export const unauthorized = (message = 'Unauthorized') => new AppError(message, 401);
export const forbidden = (message = 'Forbidden') => new AppError(message, 403);
export const notFound = (message = 'Resource not found') => new AppError(message, 404);
export const badRequest = (message = 'Bad request') => new AppError(message, 400);
export const conflict = (message = 'Resource already exists') => new AppError(message, 409);
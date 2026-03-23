import { Request, Response, NextFunction } from 'express';
import { extractTokenFromHeader, verifyAccessToken, TokenPayload } from '../utils/jwt';

// Extend Express Request interface to include user
declare global {
  namespace Express {
    interface Request {
      user?: TokenPayload;
    }
  }
}

export const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const token = extractTokenFromHeader(req.headers.authorization);

  if (!token) {
    return res.status(401).json({
      error: 'Access token required',
      message: 'Authorization header with Bearer token is required',
    });
  }

  try {
    const payload = verifyAccessToken(token);
    req.user = payload;
    next();
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Token verification failed';
    return res.status(401).json({
      error: 'Invalid token',
      message,
    });
  }
};

export const optionalAuth = (req: Request, res: Response, next: NextFunction) => {
  const token = extractTokenFromHeader(req.headers.authorization);

  if (!token) {
    return next(); // Continue without user
  }

  try {
    const payload = verifyAccessToken(token);
    req.user = payload;
  } catch (error) {
    // Ignore token errors for optional auth
  }

  next();
};
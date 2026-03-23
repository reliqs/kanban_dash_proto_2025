import { body, param, query, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

// Validation error handler middleware
export const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors.array().map(error => ({
        field: error.type === 'field' ? error.path : error.type,
        message: error.msg,
        value: error.type === 'field' ? error.value : undefined,
      })),
    });
  }
  next();
};

// Auth validation rules
export const validateRegister = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Valid email address is required'),
  body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain at least one lowercase letter, one uppercase letter, and one number'),
  handleValidationErrors,
];

export const validateLogin = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Valid email address is required'),
  body('password')
    .notEmpty()
    .withMessage('Password is required'),
  handleValidationErrors,
];

// Workspace validation rules
export const validateCreateWorkspace = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Workspace name must be between 2 and 100 characters'),
  handleValidationErrors,
];

export const validateUpdateWorkspace = [
  param('id').isString().withMessage('Workspace ID is required'),
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Workspace name must be between 2 and 100 characters'),
  handleValidationErrors,
];

// Board validation rules
export const validateCreateBoard = [
  param('id').isString().withMessage('Workspace ID is required'),
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Board name must be between 2 and 100 characters'),
  handleValidationErrors,
];

export const validateUpdateBoard = [
  param('id').isString().withMessage('Board ID is required'),
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Board name must be between 2 and 100 characters'),
  handleValidationErrors,
];

// Column validation rules
export const validateCreateColumn = [
  param('id').isString().withMessage('Board ID is required'),
  body('name')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Column name must be between 1 and 100 characters'),
  body('position')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Position must be a non-negative integer'),
  handleValidationErrors,
];

export const validateUpdateColumn = [
  param('id').isString().withMessage('Column ID is required'),
  body('name')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Column name must be between 1 and 100 characters'),
  handleValidationErrors,
];

// Card validation rules
export const validateCreateCard = [
  param('id').isString().withMessage('Column ID is required'),
  body('title')
    .trim()
    .isLength({ min: 1, max: 255 })
    .withMessage('Card title must be between 1 and 255 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Card description must not exceed 2000 characters'),
  body('assigneeId')
    .optional()
    .isString()
    .withMessage('Assignee ID must be a string'),
  body('position')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Position must be a non-negative integer'),
  handleValidationErrors,
];

export const validateUpdateCard = [
  param('id').isString().withMessage('Card ID is required'),
  body('title')
    .optional()
    .trim()
    .isLength({ min: 1, max: 255 })
    .withMessage('Card title must be between 1 and 255 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Card description must not exceed 2000 characters'),
  body('assigneeId')
    .optional()
    .isString()
    .withMessage('Assignee ID must be a string'),
  handleValidationErrors,
];

export const validateMoveCard = [
  param('id').isString().withMessage('Card ID is required'),
  body('columnId')
    .isString()
    .withMessage('Column ID is required'),
  body('position')
    .isInt({ min: 0 })
    .withMessage('Position must be a non-negative integer'),
  handleValidationErrors,
];

// User profile validation
export const validateUpdateProfile = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  body('email')
    .optional()
    .isEmail()
    .normalizeEmail()
    .withMessage('Valid email address is required'),
  handleValidationErrors,
];

// ID parameter validation
export const validateId = (paramName: string = 'id') => [
  param(paramName).isString().withMessage(`${paramName} parameter is required`),
  handleValidationErrors,
];
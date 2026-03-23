import { Router } from 'express';
import {
  getUserWorkspaces,
  getWorkspace,
  createWorkspace,
  updateWorkspace,
  deleteWorkspace,
  addMember,
} from '../controllers/workspaceController';
import { createBoard } from '../controllers/boardController';
import {
  validateCreateWorkspace,
  validateUpdateWorkspace,
  validateCreateBoard,
  validateId,
} from '../utils/validation';
import { authenticateToken } from '../middleware/auth';
import { body } from 'express-validator';
import { handleValidationErrors } from '../utils/validation';

const router = Router();

// All workspace routes require authentication
router.use(authenticateToken);

// Workspace CRUD operations
router.get('/', getUserWorkspaces);
router.post('/', validateCreateWorkspace, createWorkspace);
router.get('/:id', ...validateId(), getWorkspace);
router.put('/:id', validateUpdateWorkspace, updateWorkspace);
router.delete('/:id', ...validateId(), deleteWorkspace);

// Member management
const validateAddMember = [
  ...validateId(),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Valid email address is required'),
  handleValidationErrors,
];

router.post('/:id/members', ...validateAddMember, addMember);

// Board management within workspace
router.post('/:id/boards', validateCreateBoard, createBoard);

export default router;
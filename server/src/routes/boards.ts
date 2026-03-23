import { Router } from 'express';
import {
  getBoard,
  updateBoard,
  deleteBoard,
} from '../controllers/boardController';
import {
  validateUpdateBoard,
  validateId,
} from '../utils/validation';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// All board routes require authentication
router.use(authenticateToken);

// Board operations
router.get('/:id', ...validateId(), getBoard);
router.put('/:id', validateUpdateBoard, updateBoard);
router.delete('/:id', ...validateId(), deleteBoard);

export default router;
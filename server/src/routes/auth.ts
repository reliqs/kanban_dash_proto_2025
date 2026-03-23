import { Router } from 'express';
import { register, login, refreshToken, logout, me, updateProfile } from '../controllers/authController';
import { validateRegister, validateLogin, validateUpdateProfile } from '../utils/validation';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// Public routes
router.post('/register', validateRegister, register);
router.post('/login', validateLogin, login);
router.post('/refresh', refreshToken);
router.post('/logout', logout);

// Protected routes
router.get('/me', authenticateToken, me);
router.put('/me', authenticateToken, validateUpdateProfile, updateProfile);

export default router;
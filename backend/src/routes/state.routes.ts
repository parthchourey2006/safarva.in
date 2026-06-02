import { Router } from 'express';
import {
  getAllStates,
  getStateBySlug,
  createState,
  updateState,
  deleteState
} from '../controllers/state.controller';
import { authenticateToken } from '../middleware/auth.middleware';

const router = Router();

// Public routes
router.get('/', getAllStates);
router.get('/:slug', getStateBySlug);

// Admin routes (will add role-based auth later)
router.post('/', authenticateToken, createState);
router.put('/:slug', authenticateToken, updateState);
router.delete('/:slug', authenticateToken, deleteState);

export default router;

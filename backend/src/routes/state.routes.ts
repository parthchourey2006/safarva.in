import { Router } from 'express';
import {
  getAllStates,
  getStateBySlug,
  createState,
  updateState,
  deleteState
} from '../controllers/state.controller';
import { requireAdmin } from '../middleware/admin.middleware';

const router = Router();

// Public routes
router.get('/', getAllStates);
router.get('/:slug', getStateBySlug);

// Admin routes
router.post('/', requireAdmin, createState);
router.put('/:slug', requireAdmin, updateState);
router.patch('/:slug', requireAdmin, updateState);
router.delete('/:slug', requireAdmin, deleteState);

export default router;

import { Router } from 'express';
import {
  getAllDestinations,
  getDestinationBySlug,
  getFeaturedDestinations,
  createDestination,
  updateDestination,
  deleteDestination
} from '../controllers/destination.controller';
import { authenticateToken } from '../middleware/auth.middleware';

const router = Router();

// Public routes
router.get('/', getAllDestinations);
router.get('/featured', getFeaturedDestinations);
router.get('/:slug', getDestinationBySlug);

// Admin routes (will add role-based auth later)
router.post('/', authenticateToken, createDestination);
router.put('/:slug', authenticateToken, updateDestination);
router.delete('/:slug', authenticateToken, deleteDestination);

export default router;

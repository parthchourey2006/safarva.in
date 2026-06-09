import { Router } from 'express';
import {
  getAllDestinations,
  getDestinationBySlug,
  getFeaturedDestinations,
  createDestination,
  updateDestination,
  deleteDestination
} from '../controllers/destination.controller';
import { requireAdmin } from '../middleware/admin.middleware';

const router = Router();

// Public routes
router.get('/', getAllDestinations);
router.get('/featured', getFeaturedDestinations);
router.get('/:slug', getDestinationBySlug);

// Admin routes
router.post('/', requireAdmin, createDestination);
router.put('/:slug', requireAdmin, updateDestination);
router.patch('/:slug', requireAdmin, updateDestination);
router.delete('/:slug', requireAdmin, deleteDestination);

export default router;

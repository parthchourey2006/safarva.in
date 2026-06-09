import { Router } from 'express';
import {
  createTripRequest,
  listTripRequests,
  getTripRequest,
  updateTripRequest,
  deleteTripRequest,
  tripRequestStats,
} from '../controllers/tripRequest.controller';
import { requireAdmin } from '../middleware/admin.middleware';

const router = Router();

// Public route - Plan My Trip form submission
router.post('/', createTripRequest);

// Admin routes
router.get('/', requireAdmin, listTripRequests);
router.get('/stats', requireAdmin, tripRequestStats);
router.get('/:id', requireAdmin, getTripRequest);
router.patch('/:id', requireAdmin, updateTripRequest);
router.delete('/:id', requireAdmin, deleteTripRequest);

export default router;

import { Router } from 'express';
import {
  listPackages,
  getPackageBySlug,
  createPackage,
  updatePackage,
  deletePackage,
  adminListPackages,
} from '../controllers/package.controller';
import { requireAdmin } from '../middleware/admin.middleware';

const router = Router();

// Public
router.get('/', listPackages);

// Admin (must come before /:slug to avoid conflict)
router.get('/admin/all', requireAdmin, adminListPackages);
router.post('/', requireAdmin, createPackage);
router.patch('/:slug', requireAdmin, updatePackage);
router.delete('/:slug', requireAdmin, deletePackage);

// Public (slug)
router.get('/:slug', getPackageBySlug);

export default router;

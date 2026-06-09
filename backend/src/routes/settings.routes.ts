import { Router } from 'express';
import { getSettings, updateSettings } from '../controllers/settings.controller';
import { requireAdmin } from '../middleware/admin.middleware';

const router = Router();

router.get('/', getSettings);
router.patch('/', requireAdmin, updateSettings);

export default router;

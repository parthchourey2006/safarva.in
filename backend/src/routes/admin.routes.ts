import { Router } from 'express';
import { adminLogin, adminVerify } from '../controllers/admin.controller';
import { requireAdmin } from '../middleware/admin.middleware';

const router = Router();

router.post('/login', adminLogin);
router.get('/verify', requireAdmin, adminVerify);

export default router;

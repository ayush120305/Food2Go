import { Router } from 'express';
import { getDashboardStats } from '../controllers/adminController.js';
import { protect } from '../middleware/authMiddleware.js';
import { requireAdmin } from '../middleware/adminMiddleware.js';
const router = Router();
router.get('/stats', protect, requireAdmin, getDashboardStats);
export default router;
import { Router } from 'express';
import { getProfile, getAddresses } from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';
const router = Router();
router.get('/profile', protect, getProfile);
router.get('/addresses', protect, getAddresses);
export default router;
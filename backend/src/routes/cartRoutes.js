import { Router } from 'express';
import { getCart, syncCart } from '../controllers/cartController.js';
import { protect } from '../middleware/authMiddleware.js';
const router = Router();
router.get('/', protect, getCart);
router.post('/sync', protect, syncCart);
export default router;
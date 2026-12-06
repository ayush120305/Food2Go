import { Router } from 'express';
import { addReview } from '../controllers/reviewController.js';
import { protect } from '../middleware/authMiddleware.js';
const router = Router();
router.post('/', protect, addReview);
export default router;
import { Router } from 'express';
import Category from '../models/Category.js';
import { sendResponse } from '../utils/response.js';
const router = Router();
router.get('/', async (req, res, next) => {
  try {
    const categories = await Category.find();
    sendResponse(res, 200, true, 'Categories', categories);
  } catch (err) { next(err); }
});
export default router;
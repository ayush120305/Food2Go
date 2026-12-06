import Review from '../models/Review.js';
import { sendResponse } from '../utils/response.js';

export const addReview = async (req, res, next) => {
  try {
    const review = await Review.create({ ...req.body, user: req.user.id });
    sendResponse(res, 201, true, 'Review posted', review);
  } catch (err) {
    next(err);
  }
};
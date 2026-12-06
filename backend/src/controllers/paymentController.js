import { recordPayment } from '../services/paymentService.js';
import { sendResponse } from '../utils/response.js';

export const processPayment = async (req, res, next) => {
  try {
    const payment = await recordPayment({ ...req.body, userId: req.user?.id });
    sendResponse(res, 200, true, 'Payment processed successfully', payment);
  } catch (err) {
    next(err);
  }
};
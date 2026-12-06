import Payment from '../models/Payment.js';

export const recordPayment = async ({ orderId, userId, method, amount, transactionId }) => {
  return await Payment.create({
    order: orderId,
    user: userId,
    paymentMethod: method,
    amount,
    transactionId,
    status: 'completed'
  });
};
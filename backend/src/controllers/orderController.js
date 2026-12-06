import Order from '../models/Order.js';
import { createNewOrder } from '../services/orderService.js';
import { sendPushNotification } from '../services/notificationService.js';
import { sendResponse } from '../utils/response.js';

export const createOrder = async (req, res, next) => {
  try {
    const order = await createNewOrder({ ...req.body, user: req.user?.id });
    sendResponse(res, 201, true, 'Order placed successfully', order);
  } catch (err) {
    next(err);
  }
};

export const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user?.id }).sort({ createdAt: -1 });
    sendResponse(res, 200, true, 'User orders', orders);
  } catch (err) {
    next(err);
  }
};

export const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return sendResponse(res, 404, false, 'Order not found');
    sendResponse(res, 200, true, 'Order retrieved', order);
  } catch (err) {
    next(err);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
    sendPushNotification(req.app.get('io'), req.params.id, status);
    sendResponse(res, 200, true, 'Order status updated', order);
  } catch (err) {
    next(err);
  }
};
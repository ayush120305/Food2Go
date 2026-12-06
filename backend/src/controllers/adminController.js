import User from '../models/User.js';
import Order from '../models/Order.js';
import Restaurant from '../models/Restaurant.js';
import { sendResponse } from '../utils/response.js';

export const getDashboardStats = async (req, res, next) => {
  try {
    const [userCount, orderCount, restaurantCount] = await Promise.all([
      User.countDocuments(),
      Order.countDocuments(),
      Restaurant.countDocuments()
    ]);
    sendResponse(res, 200, true, 'Admin stats', {
      totalUsers: userCount,
      totalOrders: orderCount,
      totalRestaurants: restaurantCount
    });
  } catch (err) {
    next(err);
  }
};
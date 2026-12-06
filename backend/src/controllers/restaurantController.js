import Restaurant from '../models/Restaurant.js';
import { sendResponse } from '../utils/response.js';

export const getRestaurants = async (req, res, next) => {
  try {
    const restaurants = await Restaurant.find().populate('menu');
    sendResponse(res, 200, true, 'Restaurants retrieved', restaurants);
  } catch (err) {
    next(err);
  }
};

export const getRestaurantById = async (req, res, next) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id).populate('menu');
    if (!restaurant) return sendResponse(res, 404, false, 'Restaurant not found');
    sendResponse(res, 200, true, 'Restaurant details', restaurant);
  } catch (err) {
    next(err);
  }
};
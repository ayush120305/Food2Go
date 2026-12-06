import Food from '../models/Food.js';
import { sendResponse } from '../utils/response.js';

export const getAllFoods = async (req, res, next) => {
  try {
    const foods = await Food.find();
    sendResponse(res, 200, true, 'Foods retrieved', foods);
  } catch (err) {
    next(err);
  }
};

export const getFoodById = async (req, res, next) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return sendResponse(res, 404, false, 'Food not found');
    sendResponse(res, 200, true, 'Food item details', food);
  } catch (err) {
    next(err);
  }
};
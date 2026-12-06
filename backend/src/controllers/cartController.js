import Cart from '../models/Cart.js';
import { sendResponse } from '../utils/response.js';

export const getCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate('items.food');
    sendResponse(res, 200, true, 'Cart retrieved', cart);
  } catch (err) {
    next(err);
  }
};

export const syncCart = async (req, res, next) => {
  try {
    const { items } = req.body;
    let cart = await Cart.findOneAndUpdate(
      { user: req.user.id },
      { items, updatedAt: Date.now() },
      { new: true, upsert: true }
    );
    sendResponse(res, 200, true, 'Cart updated', cart);
  } catch (err) {
    next(err);
  }
};
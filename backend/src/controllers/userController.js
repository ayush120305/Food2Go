import User from '../models/User.js';
import Address from '../models/Address.js';
import { sendResponse } from '../utils/response.js';

export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    sendResponse(res, 200, true, 'Profile retrieved', user);
  } catch (err) {
    next(err);
  }
};

export const getAddresses = async (req, res, next) => {
  try {
    const addresses = await Address.find({ user: req.user.id });
    sendResponse(res, 200, true, 'Addresses retrieved', addresses);
  } catch (err) {
    next(err);
  }
};
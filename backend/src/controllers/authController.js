import { registerUser, loginUser } from '../services/authService.js';
import { sendResponse } from '../utils/response.js';

export const register = async (req, res, next) => {
  try {
    const result = await registerUser(req.body);
    sendResponse(res, 201, true, 'User registered successfully', result);
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const result = await loginUser(req.body);
    sendResponse(res, 200, true, 'Login successful', result);
  } catch (err) {
    next(err);
  }
};
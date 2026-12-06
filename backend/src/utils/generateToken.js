import jwt from 'jsonwebtoken';
import { ENV } from '../config/environment.js';

export const generateToken = (userId, role = 'customer') => {
  return jwt.sign({ id: userId, role }, ENV.JWT_SECRET, {
    expiresIn: ENV.JWT_EXPIRES_IN
  });
};
import User from '../models/User.js';
import { hashPassword, comparePassword } from '../utils/hashPassword.js';
import { generateToken } from '../utils/generateToken.js';

export const registerUser = async ({ name, email, password, phone }) => {
  const existing = await User.findOne({ email });
  if (existing) throw new Error('User already exists with this email');

  const hashedPassword = await hashPassword(password);
  const user = await User.create({ name, email, password: hashedPassword, phone });
  const token = generateToken(user._id, user.role);

  return { user: { id: user._id, name: user.name, email: user.email, role: user.role }, token };
};

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error('Invalid email or password');

  const match = await comparePassword(password, user.password);
  if (!match) throw new Error('Invalid email or password');

  const token = generateToken(user._id, user.role);
  return { user: { id: user._id, name: user.name, email: user.email, role: user.role }, token };
};
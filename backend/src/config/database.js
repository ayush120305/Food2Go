import mongoose from 'mongoose';
import { ENV } from './environment.js';

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(ENV.MONGO_URI, {
      serverSelectionTimeoutMS: 3000 // Quick timeout if Mongo isn't running locally
    });
    console.log(`[MongoDB] Connected to: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`[MongoDB] Database connection failed (${error.message}). Running in fallback mode.`);
  }
};
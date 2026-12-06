import mongoose from 'mongoose';

const foodSchema = new mongoose.Schema({
  restaurant: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: true },
  category: { type: String, required: true },
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  isVeg: { type: Boolean, default: true },
  image: { type: String },
  rating: { type: Number, default: 4.5 },
  isAvailable: { type: Boolean, default: true }
});

export default mongoose.models.Food || mongoose.model('Food', foodSchema);
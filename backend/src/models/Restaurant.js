import mongoose from 'mongoose';

const restaurantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  cuisine: [{ type: String }],
  rating: { type: Number, default: 4.5 },
  ratingCount: { type: Number, default: 0 },
  deliveryTime: { type: String, default: '30 mins' },
  distance: { type: Number, default: 3.0 },
  costForTwo: { type: Number, default: 400 },
  address: { type: String, required: true },
  location: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  image: { type: String },
  banner: { type: String },
  isPureVeg: { type: Boolean, default: false },
  isOpen: { type: Boolean, default: true },
  offers: [{ type: String }],
  menu: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Food' }]
});

export default mongoose.models.Restaurant || mongoose.model('Restaurant', restaurantSchema);
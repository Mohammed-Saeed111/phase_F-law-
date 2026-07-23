import mongoose from 'mongoose';
const { Schema } = mongoose;
export default mongoose.model('Verification', new Schema({
  name: String, seed: String, email: String, barNumber: String, association: String, specialization: String, city: String,
  cardUrl: String, status: { type: String, enum: ['pending', 'approved', 'rejected', 'info_requested'], default: 'pending' }, note: String,
}, { timestamps: true }));

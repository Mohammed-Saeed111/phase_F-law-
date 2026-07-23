import mongoose from 'mongoose';
const { Schema } = mongoose;
export default mongoose.model('Video', new Schema({
  title: String, category: String, instructor: String, duration: String,
  isPro: { type: Boolean, default: false }, visible: { type: Boolean, default: true }, views: { type: Number, default: 0 }, thumb: String,
}, { timestamps: true }));

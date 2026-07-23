import mongoose from 'mongoose';
const { Schema } = mongoose;
export default mongoose.model('Review', new Schema({
  author: String, lawyer: String, rating: { type: Number, min: 1, max: 5 }, text: String,
  sentiment: { type: String, enum: ['positive', 'neutral', 'negative'], default: 'neutral' },
  status: { type: String, enum: ['published', 'disputed', 'removed'], default: 'published' },
}, { timestamps: true }));

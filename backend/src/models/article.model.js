import mongoose from 'mongoose';
const { Schema } = mongoose;
export default mongoose.model('Article', new Schema({
  title: String, category: String, excerpt: String, body: String,
  status: { type: String, enum: ['draft', 'published'], default: 'draft' }, readTime: { type: Number, default: 4 }, author: String,
}, { timestamps: true }));

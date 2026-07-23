import mongoose from 'mongoose';
const { Schema } = mongoose;
export default mongoose.model('ServerLog', new Schema({
  level: { type: String, enum: ['info', 'warn', 'error'], default: 'info' }, code: Number, method: String, path: String, ms: Number, message: String,
}, { timestamps: true }));

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
const { Schema } = mongoose;
const s = new Schema({
  fullName: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, index: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ['client', 'lawyer', 'office', 'admin', 'moderator', 'support'], default: 'client' },
  seed: String, city: String, status: { type: String, enum: ['active', 'suspended'], default: 'active' },
  permissions: [{ type: String }], // cms, finances, verifications, users, system
  isActive: { type: Boolean, default: true },
}, { timestamps: true });
s.pre('save', async function (next) { if (!this.isModified('password')) return next(); this.password = await bcrypt.hash(this.password, await bcrypt.genSalt(12)); next(); });
s.methods.comparePassword = function (c) { return bcrypt.compare(c, this.password); };
s.methods.toJSON = function () { const o = this.toObject(); delete o.password; delete o.__v; return o; };
export default mongoose.model('User', s);

import mongoose from 'mongoose';
const { Schema } = mongoose;
export const RoadmapModule = mongoose.model('RoadmapModule', new Schema({ title: String, description: String, icon: String, eta: String }, { timestamps: true }));
export const NotifySignup = mongoose.model('NotifySignup', new Schema({ email: String, module: String }, { timestamps: true }));

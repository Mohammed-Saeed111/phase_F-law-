import mongoose from 'mongoose';
const connectDB = async () => {
  try { const c = await mongoose.connect(process.env.MONGO_URI, { autoIndex: process.env.NODE_ENV !== 'production' }); console.log(`✅ MongoDB connected: ${c.connection.host}`); }
  catch (e) { console.error(`❌ MongoDB error: ${e.message}`); process.exit(1); }
};
export default connectDB;

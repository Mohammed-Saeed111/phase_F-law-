import ApiError from '../utils/ApiError.js';
export const notFound = (req, res, next) => next(ApiError.notFound(`المسار غير موجود: ${req.originalUrl}`));
// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  let s = err.statusCode || 500, m = err.message || 'خطأ في الخادم';
  if (err.code === 11000) { s = 409; m = 'القيمة مستخدمة بالفعل.'; }
  if (err.name === 'ValidationError') { s = 400; m = 'بيانات غير صحيحة.'; }
  if (process.env.NODE_ENV !== 'production' && s === 500) console.error('💥', err);
  res.status(s).json({ success: false, message: m, ...(err.details && { details: err.details }) });
};

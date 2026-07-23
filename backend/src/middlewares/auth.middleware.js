import { verifyAccess } from '../utils/token.js';
import User from '../models/user.model.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';
export const protect = asyncHandler(async (req, res, next) => {
  let token = null;
  if (req.headers.authorization?.startsWith('Bearer ')) token = req.headers.authorization.split(' ')[1];
  else if (req.cookies?.accessToken) token = req.cookies.accessToken;
  if (!token) throw ApiError.unauthorized('يجب تسجيل الدخول.');
  let d; try { d = verifyAccess(token); } catch { throw ApiError.unauthorized('انتهت الجلسة، سجّل الدخول من جديد.'); }
  const user = await User.findById(d.id);
  if (!user || !user.isActive) throw ApiError.unauthorized('الحساب غير موجود.');
  req.user = user; req.userId = user._id; next();
});
/** Admin console requires admin/moderator/support roles. */
export const adminOnly = (...roles) => (req, res, next) => {
  const allowed = roles.length ? roles : ['admin', 'moderator', 'support'];
  if (!allowed.includes(req.user.role)) throw ApiError.forbidden('هذه اللوحة مخصّصة لطاقم الإدارة.');
  next();
};

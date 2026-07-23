import User from '../models/user.model.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';
import { issueTokens, verifyRefresh, signAccess } from '../utils/token.js';
const cookieOpts = { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', maxAge: 7 * 24 * 60 * 60 * 1000 };
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) throw ApiError.unauthorized('بريد إلكتروني أو كلمة مرور غير صحيحة.');
  const { accessToken, refreshToken } = issueTokens(user);
  res.cookie('refreshToken', refreshToken, cookieOpts);
  res.json({ success: true, message: 'تم تسجيل الدخول.', data: { user, accessToken } });
});
export const refresh = asyncHandler(async (req, res) => {
  const t = req.cookies?.refreshToken; if (!t) throw ApiError.unauthorized('لا توجد جلسة.');
  let d; try { d = verifyRefresh(t); } catch { throw ApiError.unauthorized('جلسة غير صالحة.'); }
  const user = await User.findById(d.id); if (!user) throw ApiError.unauthorized('الحساب غير موجود.');
  res.json({ success: true, data: { accessToken: signAccess({ id: user._id.toString(), role: user.role }) } });
});
export const logout = asyncHandler(async (req, res) => { res.clearCookie('refreshToken', cookieOpts); res.json({ success: true, message: 'تم تسجيل الخروج.' }); });
export const getMe = asyncHandler(async (req, res) => res.json({ success: true, data: { user: req.user } }));

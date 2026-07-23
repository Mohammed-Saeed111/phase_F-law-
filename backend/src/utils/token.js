import jwt from 'jsonwebtoken';
export const signAccess = (p) => jwt.sign(p, process.env.JWT_ACCESS_SECRET, { expiresIn: process.env.JWT_ACCESS_EXPIRES || '15m' });
export const signRefresh = (p) => jwt.sign(p, process.env.JWT_REFRESH_SECRET, { expiresIn: process.env.JWT_REFRESH_EXPIRES || '7d' });
export const verifyAccess = (t) => jwt.verify(t, process.env.JWT_ACCESS_SECRET);
export const verifyRefresh = (t) => jwt.verify(t, process.env.JWT_REFRESH_SECRET);
export const issueTokens = (u) => ({ accessToken: signAccess({ id: u._id.toString(), role: u.role }), refreshToken: signRefresh({ id: u._id.toString(), role: u.role }) });

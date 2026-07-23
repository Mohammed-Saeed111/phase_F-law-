import { createContext, useContext, useState, useEffect } from 'react';
import { authApi, setToken } from '../api/index.js';
const AuthContext = createContext(null);
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); const [loading, setLoading] = useState(true);
  useEffect(() => { (async () => { try { const d = await authApi.refresh(); setToken(d.accessToken); const me = await authApi.me(); setUser(me.user); } catch { setUser(null); } finally { setLoading(false); } })(); }, []);
  const login = async (email, password) => { const d = await authApi.login({ email, password }); setToken(d.accessToken); setUser(d.user); return d.user; };
  const logout = async () => { try { await authApi.logout(); } finally { setToken(null); setUser(null); } };
  return <AuthContext.Provider value={{ user, loading, authed: Boolean(user), login, logout }}>{children}</AuthContext.Provider>;
};
export const useAuth = () => { const c = useContext(AuthContext); if (!c) throw new Error('useAuth within AuthProvider'); return c; };

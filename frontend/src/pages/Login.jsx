import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiShield } from 'react-icons/fi';
import Logo from '../components/Logo.jsx';
import { useAuth } from '../context/AuthContext.jsx';
const Login = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('admin@lawhub.eg'); const [password, setPassword] = useState('Admin@123');
  const [loading, setLoading] = useState(false); const [error, setError] = useState('');
  const submit = async (e) => { e.preventDefault(); setLoading(true); setError(''); try { await login(email, password); } catch (err) { setError(err.message || 'فشل تسجيل الدخول.'); } finally { setLoading(false); } };
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface bg-gold-radial p-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="mb-6 flex flex-col items-center"><Logo size={64} /><h1 className="mt-3 font-serif text-2xl font-bold text-gold">محاميك</h1><p className="flex items-center gap-1 text-xs text-ink-faint"><FiShield size={12} /> لوحة تحكم الأدمن</p></div>
        <div className="glass p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-ink">دخول الإدارة</h2><p className="mt-1 text-sm text-ink-muted">هذه اللوحة مخصّصة لطاقم الإدارة فقط.</p>
          <form onSubmit={submit} className="mt-5 space-y-4">
            <div className="relative"><FiMail className="absolute ltr:left-3 rtl:right-3 top-1/2 -translate-y-1/2 text-ink-faint" size={18} /><input value={email} onChange={(e) => setEmail(e.target.value)} className="input ltr:pl-10 rtl:pr-10" placeholder="البريد الإلكتروني" dir="ltr" /></div>
            <div className="relative"><FiLock className="absolute ltr:left-3 rtl:right-3 top-1/2 -translate-y-1/2 text-ink-faint" size={18} /><input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="input ltr:pl-10 rtl:pr-10" placeholder="كلمة المرور" dir="ltr" /></div>
            {error && <p className="text-center text-sm text-danger">{error}</p>}
            <button type="submit" disabled={loading} className="btn-gold w-full">{loading ? 'جارٍ الدخول…' : 'دخول'}</button>
          </form>
          <p className="mt-4 text-center text-xs text-ink-faint">حساب تجريبي: admin@lawhub.eg / Admin@123</p>
        </div>
      </motion.div>
    </div>
  );
};
export default Login;

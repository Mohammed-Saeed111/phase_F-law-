import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHome, FiSearch } from 'react-icons/fi';
import { GiScales } from 'react-icons/gi';
const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface bg-gold-radial px-6 text-center">
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="relative">
        <GiScales size={120} className="text-gold/40" />
        <motion.span animate={{ rotate: [0, -6, 6, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute inset-0 flex items-center justify-center" />
      </motion.div>
      <h1 className="mt-6 font-serif text-7xl font-bold text-gold">404</h1>
      <h2 className="mt-2 font-serif text-2xl font-bold text-ink">تُهت في ميزان العدالة</h2>
      <p className="mt-2 max-w-sm text-ink-muted">الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى برّ الأمان.</p>
      <div className="mt-6 flex w-full max-w-sm flex-col gap-3 sm:flex-row"><div className="relative flex-1"><FiSearch className="absolute ltr:left-3 rtl:right-3 top-1/2 -translate-y-1/2 text-ink-faint" size={16} /><input placeholder="ابحث…" className="input ltr:pl-9 rtl:pr-9" /></div><button onClick={() => navigate('/')} className="btn-gold"><FiHome size={16} /> لوحة التحكم</button></div>
    </div>
  );
};
export default NotFound;

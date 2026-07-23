import { useState } from 'react';
import { NavLink, useNavigate, Outlet } from 'react-router-dom';
import { FiGrid, FiBarChart2, FiCreditCard, FiUsers, FiCheckSquare, FiFileText, FiPlayCircle, FiStar, FiActivity, FiClock, FiMenu, FiLogOut, FiShield } from 'react-icons/fi';
import Logo from '../components/Logo.jsx';
import Avatar from '../components/Avatar.jsx';
import { useAuth } from '../context/AuthContext.jsx';
const NAV = [
  { to: '/', icon: FiGrid, label: 'لوحة الإشراف', end: true },
  { to: '/analytics', icon: FiBarChart2, label: 'التحليلات المتقدمة' },
  { to: '/subscriptions', icon: FiCreditCard, label: 'إدارة الاشتراكات' },
  { to: '/users', icon: FiUsers, label: 'المستخدمون والصلاحيات' },
  { to: '/verifications', icon: FiCheckSquare, label: 'طابور التوثيق' },
  { to: '/cms/news', icon: FiFileText, label: 'إدارة الأخبار' },
  { to: '/cms/videos', icon: FiPlayCircle, label: 'مكتبة الفيديو' },
  { to: '/reviews', icon: FiStar, label: 'مراقبة التقييمات' },
  { to: '/system', icon: FiActivity, label: 'صحة النظام' },
  { to: '/roadmap', icon: FiClock, label: 'قريبًا' },
];
const AdminLayout = () => {
  const [open, setOpen] = useState(false); const navigate = useNavigate(); const { user, logout } = useAuth();
  const Side = () => (
    <div className="flex h-full flex-col">
      <button onClick={() => navigate('/')} className="mb-6 flex items-center gap-3 px-2"><Logo size={38} /><div className="text-start"><p className="font-serif text-lg font-bold text-gold leading-none">محاميك</p><p className="flex items-center gap-1 font-sans text-[10px] tracking-wide text-ink-faint"><FiShield size={10} /> لوحة الأدمن</p></div></button>
      <nav className="flex-1 space-y-1 overflow-y-auto">{NAV.map(({ to, icon: Icon, label, end }) => (<NavLink key={to} to={to} end={end} onClick={() => setOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded-lg border border-transparent px-3 py-2 text-sm transition ${isActive ? 'nav-active font-semibold shadow-gold' : 'text-ink-muted hover:bg-white/5 hover:text-ink'}`}><Icon size={18} /> {label}</NavLink>))}</nav>
      <button onClick={logout} className="mt-3 flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-ink-muted transition hover:bg-white/5 hover:text-danger"><FiLogOut size={18} /> تسجيل الخروج</button>
    </div>
  );
  return (
    <div className="min-h-screen bg-surface bg-gold-radial">
      <aside className="fixed inset-y-0 ltr:left-0 rtl:right-0 hidden w-64 border-white/10 bg-surface-800/70 p-5 backdrop-blur-xl lg:block ltr:border-r rtl:border-l"><Side /></aside>
      {open && (<div className="fixed inset-0 z-40 lg:hidden"><div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} /><aside className="absolute inset-y-0 ltr:left-0 rtl:right-0 w-64 bg-surface-800 p-5"><Side /></aside></div>)}
      <div className="lg:ltr:pl-64 lg:rtl:pr-64">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-white/10 bg-surface-900/70 px-4 py-3 backdrop-blur-xl sm:px-6"><button onClick={() => setOpen(true)} className="btn-ghost p-2 lg:hidden"><FiMenu size={22} /></button><div className="ltr:ml-auto rtl:mr-auto flex items-center gap-2"><span className="chip">{user?.role === 'admin' ? 'مدير' : user?.role === 'moderator' ? 'مشرف' : 'دعم'}</span><Avatar seed={user?.seed || 'admin'} size={36} online /></div></header>
        <main className="p-4 sm:p-6 lg:p-8"><Outlet /></main>
      </div>
    </div>
  );
};
export default AdminLayout;

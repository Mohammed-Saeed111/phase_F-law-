import { useState } from 'react';
import { FiTrendingUp, FiTrendingDown, FiDollarSign } from 'react-icons/fi';
import PageHeader from '../components/PageHeader.jsx';
import Loader from '../components/Loader.jsx';
import ErrorState from '../components/ErrorState.jsx';
import { fApi } from '../api/index.js';
import useApi from '../hooks/useApi.js';
const Line = ({ points, color }) => { const max = Math.max(...points); const w = 280, h = 90; const step = w / (points.length - 1); const d = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${i * step} ${h - (p / max) * h}`).join(' '); return (<svg viewBox={`0 0 ${w} ${h}`} className="w-full" preserveAspectRatio="none" style={{ height: 90 }}><path d={d} fill="none" stroke={color} strokeWidth="2.5" /></svg>); };
const Analytics = () => {
  const [range, setRange] = useState('6m');
  const { data, loading, error, refetch } = useApi(() => fApi.analytics(), []);
  if (loading) return <Loader label="جارٍ تحميل التحليلات…" />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;
  const { series, specialties, churnRate, arpu } = data; const sMax = Math.max(...specialties.map((s) => s.value));
  return (
    <div className="space-y-6">
      <PageHeader title="التحليلات المتقدمة والتقارير" subtitle="استكشاف عميق للبيانات ونمو الأعمال"><div className="flex gap-2">{['1m', '6m', '1y'].map((r) => (<button key={r} onClick={() => setRange(r)} className={`chip ${range === r ? 'bg-gold text-surface' : ''}`}>{r === '1m' ? 'شهر' : r === '6m' ? '6 شهور' : 'سنة'}</button>))}</div></PageHeader>
      <div className="grid gap-4 sm:grid-cols-3"><div className="card p-5"><div className="flex items-center gap-2 text-ok"><FiDollarSign size={18} /><span className="text-xs text-ink-muted">متوسط الإيراد لكل مستخدم</span></div><p className="mt-3 font-sans text-2xl font-bold text-ink">{arpu} ج.م</p></div><div className="card p-5"><div className="flex items-center gap-2 text-danger"><FiTrendingDown size={18} /><span className="text-xs text-ink-muted">معدّل التسرّب (Churn)</span></div><p className="mt-3 font-sans text-2xl font-bold text-ink">{churnRate}%</p></div><div className="card p-5"><div className="flex items-center gap-2 text-gold"><FiTrendingUp size={18} /><span className="text-xs text-ink-muted">نمو المستخدمين</span></div><p className="mt-3 font-sans text-2xl font-bold text-ink">+{Math.round((series.users.at(-1) / series.users[0] - 1) * 100)}%</p></div></div>
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="card p-6"><h3 className="mb-3 font-bold text-ink">الإيرادات</h3><Line points={series.revenue} color="#C9A24B" /></section>
        <section className="card p-6"><h3 className="mb-3 font-bold text-ink">نمو المستخدمين</h3><Line points={series.users} color="#3FB984" /></section>
        <section className="card p-6"><h3 className="mb-3 font-bold text-ink">التسرّب</h3><Line points={series.churn} color="#E05B5B" /></section>
      </div>
      <section className="card p-6"><h2 className="mb-4 font-bold text-ink">شعبية التخصصات القانونية</h2><div className="space-y-3">{specialties.map((s) => (<div key={s.label} className="flex items-center gap-3 text-sm"><span className="w-24 text-ink-muted">{s.label}</span><div className="h-3 flex-1 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-gold-dark to-gold" style={{ width: `${(s.value / sMax) * 100}%` }} /></div><span className="w-10 text-end font-sans text-ink">{s.value}%</span></div>))}</div></section>
    </div>
  );
};
export default Analytics;

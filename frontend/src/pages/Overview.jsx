import { motion } from 'framer-motion';
import { FiTrendingUp } from 'react-icons/fi';
import PageHeader from '../components/PageHeader.jsx';
import StatCard from '../components/StatCard.jsx';
import Loader from '../components/Loader.jsx';
import ErrorState from '../components/ErrorState.jsx';
import { fApi } from '../api/index.js';
import useApi from '../hooks/useApi.js';
const Overview = () => {
  const { data, loading, error, refetch } = useApi(() => fApi.overview(), []);
  if (loading) return <Loader label="جارٍ تحميل لوحة الإشراف…" />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;
  const { kpis, revenue, geo, split } = data; const max = Math.max(...revenue.map((d) => d.v)); const geoMax = Math.max(...geo.map((g) => g.value));
  return (
    <div className="space-y-6">
      <PageHeader title="لوحة الإشراف على المنصة" subtitle="مركز القيادة — نظرة تنفيذية على صحة النظام" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{kpis.map((k) => <StatCard key={k.key} {...k} />)}</div>
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <section className="card p-6"><div className="mb-6 flex items-center gap-2"><FiTrendingUp className="text-gold" /><h2 className="font-bold text-ink">نمو الإيرادات (بالألف ج.م)</h2></div><div className="flex h-52 items-end justify-between gap-3">{revenue.map((d) => (<div key={d.m} className="flex flex-1 flex-col items-center gap-2"><motion.div initial={{ height: 0 }} animate={{ height: `${(d.v / max) * 100}%` }} transition={{ duration: 0.5 }} className="w-full rounded-t-lg bg-gradient-to-t from-gold/25 to-gold" /><span className="text-[10px] text-ink-faint">{d.m}</span></div>))}</div></section>
        <section className="card p-6"><h2 className="mb-4 font-bold text-ink">توزيع النشاط جغرافيًا</h2><div className="space-y-3">{geo.map((g) => (<div key={g.gov} className="flex items-center gap-3 text-sm"><span className="w-20 text-ink-muted">{g.gov}</span><div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gold" style={{ width: `${(g.value / geoMax) * 100}%` }} /></div><span className="w-8 text-end font-sans text-ink">{g.value}%</span></div>))}</div><div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/5 pt-4 text-center"><div><p className="font-sans text-2xl font-bold text-gold">{split.lawyers}</p><p className="text-xs text-ink-muted">محامون</p></div><div><p className="font-sans text-2xl font-bold text-info">{split.clients}</p><p className="text-xs text-ink-muted">عملاء</p></div></div></section>
      </div>
    </div>
  );
};
export default Overview;

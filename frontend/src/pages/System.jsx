import { FiActivity, FiCpu, FiHardDrive, FiUsers } from 'react-icons/fi';
import PageHeader from '../components/PageHeader.jsx';
import Loader from '../components/Loader.jsx';
import ErrorState from '../components/ErrorState.jsx';
import { fApi } from '../api/index.js';
import useApi from '../hooks/useApi.js';
const LVL = { info: 'text-ok', warn: 'text-warn', error: 'text-danger' };
const codeColor = (c) => c >= 500 ? 'text-danger' : c >= 400 ? 'text-warn' : 'text-ok';
const System = () => {
  const { data, loading, error, refetch } = useApi(() => fApi.health(), []);
  if (loading) return <Loader label="جارٍ تحميل حالة النظام…" />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;
  const { logs, stats, responseTimes } = data; const rMax = Math.max(...responseTimes);
  return (
    <div className="space-y-6">
      <PageHeader title="صحة النظام وسجلّات الخادم" subtitle="مراقبة البنية التحتية في الوقت الحقيقي" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="card p-5"><div className="flex items-center gap-2 text-ok"><FiActivity size={18} /><span className="text-xs text-ink-muted">مدة التشغيل</span></div><p className="mt-3 font-sans text-2xl font-bold text-ink">{stats.uptime}</p></div>
        <div className="card p-5"><div className="flex items-center gap-2 text-gold"><FiActivity size={18} /><span className="text-xs text-ink-muted">متوسط زمن الاستجابة</span></div><p className="mt-3 font-sans text-2xl font-bold text-ink">{stats.apiAvgMs}ms</p></div>
        <div className="card p-5"><div className="flex items-center gap-2 text-info"><FiUsers size={18} /><span className="text-xs text-ink-muted">جلسات نشطة</span></div><p className="mt-3 font-sans text-2xl font-bold text-ink">{stats.activeSessions}</p></div>
        <div className="card p-5"><div className="flex items-center gap-2 text-danger"><FiActivity size={18} /><span className="text-xs text-ink-muted">معدّل الأخطاء</span></div><p className="mt-3 font-sans text-2xl font-bold text-ink">{stats.errorRate}</p></div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <section className="rounded-2xl border border-gold/20 bg-black/60 p-4 font-mono text-xs" dir="ltr"><div className="mb-3 flex items-center gap-2 text-gold"><span className="h-2.5 w-2.5 rounded-full bg-danger" /><span className="h-2.5 w-2.5 rounded-full bg-warn" /><span className="h-2.5 w-2.5 rounded-full bg-ok" /><span className="ml-2 text-ink-faint">server.log — live</span></div><div className="max-h-[52vh] space-y-1 overflow-y-auto">{logs.map((l) => (<div key={l._id} className="flex flex-wrap gap-2"><span className="text-ink-faint">{new Date(l.createdAt).toLocaleTimeString('en-GB')}</span><span className={`font-bold uppercase ${LVL[l.level]}`}>[{l.level}]</span><span className={`font-bold ${codeColor(l.code)}`}>{l.code}</span><span className="text-info">{l.method}</span><span className="text-ink">{l.path}</span><span className="text-ink-faint">{l.ms}ms</span><span className="text-ink-muted">— {l.message}</span></div>))}</div></section>
        <aside className="space-y-4"><div className="card p-5"><h3 className="mb-3 font-bold text-ink">زمن الاستجابة (آخر 7)</h3><div className="flex h-32 items-end justify-between gap-2">{responseTimes.map((t, i) => (<div key={i} className="flex-1 rounded-t bg-gradient-to-t from-gold/20 to-gold" style={{ height: `${(t / rMax) * 100}%` }} title={`${t}ms`} />))}</div></div>
          <div className="card p-5 space-y-4"><div><div className="mb-1 flex items-center justify-between text-sm"><span className="flex items-center gap-1 text-ink-muted"><FiCpu size={14} /> المعالج</span><span className="font-sans text-ink">{stats.cpu}%</span></div><div className="h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gold" style={{ width: `${stats.cpu}%` }} /></div></div><div><div className="mb-1 flex items-center justify-between text-sm"><span className="flex items-center gap-1 text-ink-muted"><FiHardDrive size={14} /> الذاكرة</span><span className="font-sans text-ink">{stats.memory}%</span></div><div className="h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-warn" style={{ width: `${stats.memory}%` }} /></div></div></div>
        </aside>
      </div>
    </div>
  );
};
export default System;

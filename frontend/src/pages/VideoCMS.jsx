import { useState, useEffect } from 'react';
import { FiPlay, FiUpload, FiEye, FiEyeOff, FiAward } from 'react-icons/fi';
import PageHeader from '../components/PageHeader.jsx';
import Loader from '../components/Loader.jsx';
import ErrorState from '../components/ErrorState.jsx';
import { fApi } from '../api/index.js';
import useApi from '../hooks/useApi.js';
const VideoCMS = () => {
  const { data, loading, error, refetch } = useApi(() => fApi.videos(), []);
  const [rows, setRows] = useState([]); useEffect(() => { if (data) setRows(data); }, [data]);
  if (loading) return <Loader label="جارٍ تحميل الفيديوهات…" />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;
  const toggle = async (v, key) => { const val = !v[key]; setRows((r) => r.map((x) => (x.id === v.id ? { ...x, [key]: val } : x))); try { await fApi.updateVideo(v.id, { [key]: val }); } catch { /* ignore */ } };
  return (
    <div className="space-y-6">
      <PageHeader title="إدارة مكتبة الفيديو" subtitle="رفع الفيديوهات وإدارة الظهور وتحليلات المشاهدة"><button className="btn-gold text-sm"><FiUpload size={16} /> رفع فيديو</button></PageHeader>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{rows.map((v) => (
        <div key={v.id} className="card overflow-hidden">
          <div className="relative h-36 bg-gradient-to-br from-surface-600 to-surface-900"><span className="absolute inset-0 flex items-center justify-center text-gold/30"><FiPlay size={38} /></span><span className="absolute bottom-2 ltr:left-2 rtl:right-2 rounded bg-black/60 px-1.5 py-0.5 text-[11px] text-white" dir="ltr">{v.duration}</span>{v.isPro && <span className="absolute top-2 ltr:right-2 rtl:left-2 inline-flex items-center gap-1 rounded-full bg-gold px-2 py-0.5 text-[11px] font-bold text-surface"><FiAward size={11} /> Pro</span>}</div>
          <div className="p-4"><h3 className="font-bold text-ink line-clamp-1">{v.title}</h3><p className="mt-1 text-xs text-ink-muted">{v.instructor} · {v.views} مشاهدة</p>
            <div className="mt-3 flex items-center gap-2"><button onClick={() => toggle(v, 'visible')} className={`flex flex-1 items-center justify-center gap-1 rounded-lg border py-2 text-xs ${v.visible ? 'border-ok/40 bg-ok/10 text-ok' : 'border-white/10 text-ink-muted'}`}>{v.visible ? <FiEye size={14} /> : <FiEyeOff size={14} />} {v.visible ? 'ظاهر' : 'مخفي'}</button><button onClick={() => toggle(v, 'isPro')} className={`flex flex-1 items-center justify-center gap-1 rounded-lg border py-2 text-xs ${v.isPro ? 'border-gold/40 bg-gold/10 text-gold' : 'border-white/10 text-ink-muted'}`}><FiAward size={14} /> {v.isPro ? 'مميّز' : 'مجاني'}</button></div>
          </div>
        </div>
      ))}</div>
    </div>
  );
};
export default VideoCMS;

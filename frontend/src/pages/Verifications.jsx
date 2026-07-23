import { useState, useEffect } from 'react';
import { FiCheck, FiX, FiAlertCircle, FiZoomIn, FiFileText } from 'react-icons/fi';
import PageHeader from '../components/PageHeader.jsx';
import Avatar from '../components/Avatar.jsx';
import Loader from '../components/Loader.jsx';
import ErrorState from '../components/ErrorState.jsx';
import { fApi } from '../api/index.js';
import useApi from '../hooks/useApi.js';
const Verifications = () => {
  const { data, loading, error, refetch } = useApi(() => fApi.verifications({ status: 'pending' }), []);
  const [queue, setQueue] = useState([]); const [active, setActive] = useState(null); const [zoom, setZoom] = useState(false);
  useEffect(() => { if (data) { setQueue(data); setActive(data[0] || null); } }, [data]);
  if (loading) return <Loader label="جارٍ تحميل طابور التوثيق…" />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;
  const act = async (action) => { if (!active) return; const id = active.id; const rest = queue.filter((q) => q.id !== id); setQueue(rest); setActive(rest[0] || null); try { await fApi.reviewVerification(id, { action }); } catch { /* ignore */ } };
  return (
    <div className="space-y-6">
      <PageHeader title="طابور التوثيق" subtitle="مراجعة كارنيهات النقابة واعتماد المحامين" />
      {queue.length === 0 ? (<div className="card p-16 text-center"><FiCheck size={40} className="mx-auto text-ok" /><p className="mt-4 text-lg font-bold text-ink">لا توجد طلبات معلّقة 🎉</p><p className="mt-1 text-sm text-ink-muted">تمّت مراجعة كل طلبات التوثيق.</p></div>)
        : (<div className="grid gap-6 lg:grid-cols-[300px_1fr]">
          <aside className="card overflow-hidden"><div className="border-b border-white/10 p-3 text-sm font-semibold text-ink">الطابور ({queue.length})</div><div className="max-h-[70vh] overflow-y-auto">{queue.map((v) => (<button key={v.id} onClick={() => setActive(v)} className={`flex w-full items-center gap-3 border-b border-white/5 p-3 text-start transition ${active?.id === v.id ? 'bg-gold/10' : 'hover:bg-white/5'}`}><Avatar seed={v.seed} size={40} /><div className="flex-1 overflow-hidden"><p className="truncate text-sm font-semibold text-ink">{v.name}</p><p className="truncate text-xs text-ink-faint">{v.specialization}</p></div></button>))}</div></aside>
          {active && (<section className="grid gap-6 md:grid-cols-2">
            <div className="card p-5"><h3 className="mb-3 flex items-center justify-between font-bold text-ink">كارنيه النقابة <button onClick={() => setZoom((z) => !z)} className="btn-ghost p-1.5"><FiZoomIn size={16} /></button></h3><div className={`relative flex items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-surface-600 to-surface-900 transition-all ${zoom ? 'h-96' : 'h-64'}`}><FiFileText size={zoom ? 90 : 60} className="text-gold/30" /><span className="absolute bottom-3 text-xs text-ink-faint">صورة الكارنيه (محاكاة)</span></div></div>
            <div className="card p-5"><h3 className="mb-4 font-bold text-ink">بيانات المحامي</h3><div className="flex items-center gap-3 border-b border-white/5 pb-4"><Avatar seed={active.seed} size={56} /><div><p className="font-bold text-ink">{active.name}</p><p className="font-sans text-xs text-ink-faint" dir="ltr">{active.email}</p></div></div><dl className="mt-4 space-y-3 text-sm">{[['رقم القيد', active.barNumber, true], ['النقابة', active.association], ['التخصص', active.specialization], ['المدينة', active.city]].map(([l, v, ltr]) => (<div key={l} className="flex justify-between"><dt className="text-ink-muted">{l}</dt><dd className="font-semibold text-ink" dir={ltr ? 'ltr' : 'rtl'}>{v}</dd></div>))}</dl>
              <div className="mt-6 grid grid-cols-3 gap-2"><button onClick={() => act('approve')} className="flex items-center justify-center gap-1 rounded-lg bg-ok py-2.5 text-sm font-semibold text-surface hover:opacity-90"><FiCheck size={16} /> اعتماد</button><button onClick={() => act('request_info')} className="flex items-center justify-center gap-1 rounded-lg border border-warn/40 py-2.5 text-sm font-semibold text-warn hover:bg-warn/10"><FiAlertCircle size={16} /> طلب معلومات</button><button onClick={() => act('reject')} className="flex items-center justify-center gap-1 rounded-lg border border-danger/40 py-2.5 text-sm font-semibold text-danger hover:bg-danger/10"><FiX size={16} /> رفض</button></div>
            </div>
          </section>)}
        </div>)}
    </div>
  );
};
export default Verifications;

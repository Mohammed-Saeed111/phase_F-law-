import { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import Avatar from '../components/Avatar.jsx';
import Loader from '../components/Loader.jsx';
import ErrorState from '../components/ErrorState.jsx';
import { fApi } from '../api/index.js';
import useApi from '../hooks/useApi.js';
const STATUS = { active: { l: 'نشط', c: 'text-ok border-ok/30 bg-ok/10' }, trial: { l: 'تجريبي', c: 'text-info border-info/30 bg-info/10' }, past_due: { l: 'متأخر', c: 'text-danger border-danger/30 bg-danger/10' }, cancelled: { l: 'ملغى', c: 'text-ink-muted border-white/15 bg-white/5' } };
const Subscriptions = () => {
  const { data, loading, error, refetch } = useApi(() => fApi.subscriptions(), []);
  const [rows, setRows] = useState([]); useEffect(() => { if (data) setRows(data); }, [data]);
  if (loading) return <Loader label="جارٍ تحميل الاشتراكات…" />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;
  const extend = async (s) => { setRows((r) => r.map((x) => (x.id === s.id ? { ...x, status: 'active' } : x))); try { await fApi.updateSubscription(s.id, { status: 'active' }); } catch { /* ignore */ } };
  return (
    <div className="space-y-6">
      <PageHeader title="إدارة الاشتراكات" subtitle="الفوترة المهنية وباقات الاشتراك والتجاوزات اليدوية" />
      <div className="card overflow-x-auto"><table className="w-full min-w-[720px] text-sm"><thead><tr className="border-b border-white/10 text-ink-muted"><th className="p-4 text-start font-medium">الحساب</th><th className="p-4 text-start font-medium">الباقة</th><th className="p-4 text-start font-medium">المبلغ</th><th className="p-4 text-start font-medium">الدورة</th><th className="p-4 text-start font-medium">الحالة</th><th className="p-4 text-start font-medium">التجديد</th><th className="p-4 text-start font-medium">إجراء</th></tr></thead><tbody>{rows.map((s) => { const st = STATUS[s.status] || STATUS.active; return (<tr key={s.id} className="border-b border-white/5"><td className="p-4"><div className="flex items-center gap-2"><Avatar seed={s.seed} size={32} /><span className="text-ink">{s.account}</span></div></td><td className="p-4"><span className="chip">{s.plan}</span></td><td className="p-4 font-sans text-gold">{s.amount} ج.م</td><td className="p-4 text-ink-muted">{s.cycle === 'monthly' ? 'شهري' : 'سنوي'}</td><td className="p-4"><span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${st.c}`}>{st.l}</span></td><td className="p-4 text-ink-muted" dir="ltr">{s.renewsAt}</td><td className="p-4">{s.status !== 'active' && <button onClick={() => extend(s)} className="btn-outline px-3 py-1.5 text-xs">تفعيل/تمديد</button>}</td></tr>); })}</tbody></table></div>
    </div>
  );
};
export default Subscriptions;

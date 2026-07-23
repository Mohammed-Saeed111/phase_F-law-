import { useState } from 'react';
import * as Fi from 'react-icons/fi';
import PageHeader from '../components/PageHeader.jsx';
import Loader from '../components/Loader.jsx';
import ErrorState from '../components/ErrorState.jsx';
import { fApi } from '../api/index.js';
import useApi from '../hooks/useApi.js';
const Roadmap = () => {
  const { data: modules, loading, error, refetch } = useApi(() => fApi.roadmap(), []);
  const [email, setEmail] = useState(''); const [sentFor, setSentFor] = useState(null); const [err, setErr] = useState('');
  if (loading) return <Loader label="جارٍ تحميل خارطة الطريق…" />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;
  const notify = async (m) => { if (!email) { setErr('أدخل بريدك الإلكتروني.'); return; } setErr(''); try { await fApi.notify({ email, module: m.title }); setSentFor(m.id); setTimeout(() => setSentFor(null), 2500); } catch (e) { setErr(e.message); } };
  return (
    <div className="space-y-6">
      <PageHeader title="قريبًا — وحدات مستقبلية" subtitle="خارطة طريق التوسّعات القادمة للمنصة" />
      <div className="glass-gold p-5"><div className="flex flex-col gap-3 sm:flex-row sm:items-center"><div className="flex-1"><p className="font-semibold text-ink">اشترك لتصلك إشعارات الإطلاق</p><p className="text-sm text-ink-muted">أدخل بريدك لتحصل على تنبيه فور توفّر أي وحدة جديدة.</p></div><div className="flex gap-2"><input value={email} onChange={(e) => setEmail(e.target.value)} className="input w-56" placeholder="you@example.com" dir="ltr" /></div></div>{err && <p className="mt-2 text-sm text-danger">{err}</p>}</div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{modules.map((m) => { const Icon = Fi[m.icon] || Fi.FiBox; const sent = sentFor === m.id; return (
        <div key={m.id} className="glass relative overflow-hidden p-6 transition hover:shadow-gold" style={{ boxShadow: '0 0 0 1px rgba(201,162,75,0.15)' }}>
          <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gold/10 blur-2xl" />
          <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/30 bg-gold/10 text-gold"><Icon size={28} /></span>
          <h3 className="relative mt-4 font-serif text-lg font-bold text-ink">{m.title}</h3>
          <p className="relative mt-2 text-sm text-ink-muted">{m.description}</p>
          <div className="relative mt-4 flex items-center justify-between"><span className="chip"><Fi.FiClock size={12} /> {m.eta}</span><button onClick={() => notify(m)} className={`text-sm font-semibold ${sent ? 'text-ok' : 'text-gold hover:text-gold-light'}`}>{sent ? '✓ سيصلك إشعار' : 'أبلغني'}</button></div>
        </div>
      ); })}</div>
    </div>
  );
};
export default Roadmap;

import { useState, useEffect } from 'react';
import { FiStar, FiSmile, FiMeh, FiFrown, FiFlag, FiTrash2, FiCheck } from 'react-icons/fi';
import PageHeader from '../components/PageHeader.jsx';
import Avatar from '../components/Avatar.jsx';
import Loader from '../components/Loader.jsx';
import ErrorState from '../components/ErrorState.jsx';
import { fApi } from '../api/index.js';
import useApi from '../hooks/useApi.js';
const SENT = { positive: { l: 'إيجابي', c: 'text-ok', icon: FiSmile }, neutral: { l: 'محايد', c: 'text-warn', icon: FiMeh }, negative: { l: 'سلبي', c: 'text-danger', icon: FiFrown } };
const Stars = ({ v }) => (<span className="inline-flex" dir="ltr">{[1,2,3,4,5].map((n) => <FiStar key={n} size={13} className={n <= v ? 'fill-gold text-gold' : 'text-ink-faint'} />)}</span>);
const Reviews = () => {
  const { data, loading, error, refetch } = useApi(() => fApi.reviews(), []);
  const [rows, setRows] = useState([]); const [sent, setSent] = useState(null);
  useEffect(() => { if (data) { setRows(data.reviews); setSent(data.sentiment); } }, [data]);
  if (loading) return <Loader label="جارٍ تحميل التقييمات…" />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;
  const total = sent.positive + sent.neutral + sent.negative || 1;
  const mod = async (r, status) => { setRows((x) => x.map((y) => (y.id === r.id ? { ...y, status } : y))); try { await fApi.moderateReview(r.id, status); } catch { /* ignore */ } };
  return (
    <div className="space-y-6">
      <PageHeader title="مراقبة التقييمات والسمعة" subtitle="تحليل المشاعر (NLP) وإدارة نزاعات التقييم" />
      <div className="grid gap-4 sm:grid-cols-3">{Object.entries(SENT).map(([k, v]) => { const Icon = v.icon; const val = sent[k]; return (<div key={k} className="card p-5"><div className={`flex items-center gap-2 ${v.c}`}><Icon size={20} /><span className="text-sm text-ink-muted">{v.l}</span></div><p className="mt-3 font-sans text-2xl font-bold text-ink">{val} <span className="text-sm text-ink-faint">({Math.round((val / total) * 100)}%)</span></p><div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"><div className={`h-full rounded-full ${k === 'positive' ? 'bg-ok' : k === 'neutral' ? 'bg-warn' : 'bg-danger'}`} style={{ width: `${(val / total) * 100}%` }} /></div></div>); })}</div>
      <div className="space-y-3">{rows.map((r) => { const s = SENT[r.sentiment] || SENT.neutral; const SIcon = s.icon; return (
        <div key={r.id} className="card p-4"><div className="flex items-start gap-3"><Avatar seed={r.author} size={40} /><div className="flex-1"><div className="flex flex-wrap items-center gap-2"><span className="font-semibold text-ink">{r.author}</span><span className="text-xs text-ink-faint">← {r.lawyer}</span><Stars v={r.rating} /><span className={`inline-flex items-center gap-1 text-xs ${s.c}`}><SIcon size={13} /> {s.l}</span>{r.status !== 'published' && <span className="chip">{r.status === 'disputed' ? 'قيد النزاع' : 'محذوف'}</span>}</div><p className="mt-2 text-sm text-ink-muted">{r.text}</p><div className="mt-3 flex gap-2">{r.status !== 'removed' && <button onClick={() => mod(r, 'removed')} className="btn-ghost text-xs text-danger hover:bg-danger/10"><FiTrash2 size={13} /> إزالة</button>}{r.status === 'disputed' && <button onClick={() => mod(r, 'published')} className="btn-ghost text-xs text-ok hover:bg-ok/10"><FiCheck size={13} /> اعتماد</button>}{r.status === 'published' && <button onClick={() => mod(r, 'disputed')} className="btn-ghost text-xs text-warn hover:bg-warn/10"><FiFlag size={13} /> وضع في نزاع</button>}</div></div></div></div>
      ); })}</div>
    </div>
  );
};
export default Reviews;

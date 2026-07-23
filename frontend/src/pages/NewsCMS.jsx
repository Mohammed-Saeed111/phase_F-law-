import { useState, useEffect } from 'react';
import { FiPlus, FiTrash2, FiEye, FiSave } from 'react-icons/fi';
import PageHeader from '../components/PageHeader.jsx';
import Loader from '../components/Loader.jsx';
import ErrorState from '../components/ErrorState.jsx';
import { fApi } from '../api/index.js';
import useApi from '../hooks/useApi.js';
const blank = { title: '', category: 'قانون العمل', excerpt: '', body: '', status: 'draft', readTime: 4 };
const NewsCMS = () => {
  const { data, loading, error, refetch } = useApi(() => fApi.articles(), []);
  const [list, setList] = useState([]); const [draft, setDraft] = useState(blank);
  useEffect(() => { if (data) setList(data); }, [data]);
  if (loading) return <Loader label="جارٍ تحميل المقالات…" />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;
  const pick = (a) => setDraft(a);
  const save = async (status) => { const body = { ...draft, status: status || draft.status };
    try { if (draft.id) { const u = await fApi.updateArticle(draft.id, body); setList((l) => l.map((x) => (x.id === u.id ? u : x))); setDraft(u); } else { const c = await fApi.createArticle(body); setList((l) => [c, ...l]); setDraft(c); } } catch { /* ignore */ } };
  const del = async (id) => { setList((l) => l.filter((x) => x.id !== id)); if (draft.id === id) setDraft(blank); try { await fApi.deleteArticle(id); } catch { /* ignore */ } };
  return (
    <div className="space-y-6">
      <PageHeader title="إدارة المحتوى — الأخبار" subtitle="تحرير ونشر مقالات الأخبار القانونية"><button onClick={() => setDraft(blank)} className="btn-outline text-sm"><FiPlus size={16} /> مقال جديد</button></PageHeader>
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="card overflow-hidden"><div className="border-b border-white/10 p-3 text-sm font-semibold text-ink">المقالات</div><div className="max-h-[70vh] overflow-y-auto">{list.map((a) => (<div key={a.id} className={`flex items-center gap-2 border-b border-white/5 p-3 ${draft.id === a.id ? 'bg-gold/10' : ''}`}><button onClick={() => pick(a)} className="flex-1 text-start"><p className="truncate text-sm font-semibold text-ink">{a.title}</p><p className="text-xs"><span className={a.status === 'published' ? 'text-ok' : 'text-warn'}>{a.status === 'published' ? 'منشور' : 'مسودة'}</span> · <span className="text-ink-faint">{a.category}</span></p></button><button onClick={() => del(a.id)} className="btn-ghost p-1.5 text-danger"><FiTrash2 size={15} /></button></div>))}</div></aside>
        <div className="grid gap-6 md:grid-cols-2">
          <section className="card p-5 space-y-3"><h3 className="font-bold text-ink">تحرير</h3><input value={draft.title} onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))} className="input" placeholder="عنوان المقال" /><div className="grid grid-cols-2 gap-3"><input value={draft.category} onChange={(e) => setDraft((d) => ({ ...d, category: e.target.value }))} className="input" placeholder="التصنيف" /><input type="number" value={draft.readTime} onChange={(e) => setDraft((d) => ({ ...d, readTime: +e.target.value }))} className="input" placeholder="دقائق القراءة" dir="ltr" /></div><input value={draft.excerpt} onChange={(e) => setDraft((d) => ({ ...d, excerpt: e.target.value }))} className="input" placeholder="مقتطف موجز" /><textarea value={draft.body} onChange={(e) => setDraft((d) => ({ ...d, body: e.target.value }))} rows={8} className="input resize-none" placeholder="نص المقال…" /><div className="flex gap-2"><button onClick={() => save('draft')} className="btn-outline flex-1 text-sm"><FiSave size={16} /> حفظ كمسودة</button><button onClick={() => save('published')} className="btn-gold flex-1 text-sm"><FiEye size={16} /> نشر</button></div></section>
          <section className="card p-5"><h3 className="mb-3 font-bold text-ink">معاينة حيّة</h3><div className="rounded-lg border border-white/10 bg-white/95 p-6 text-surface" style={{ minHeight: 320 }}><span className="inline-block rounded-full bg-gold/20 px-2 py-0.5 text-xs text-surface">{draft.category}</span><h2 className="mt-3 font-serif text-2xl font-bold">{draft.title || 'عنوان المقال'}</h2><p className="mt-2 text-sm text-surface/70">{draft.excerpt}</p><p className="mt-4 whitespace-pre-wrap font-sans text-sm leading-7">{draft.body || 'نص المقال يظهر هنا…'}</p></div></section>
        </div>
      </div>
    </div>
  );
};
export default NewsCMS;

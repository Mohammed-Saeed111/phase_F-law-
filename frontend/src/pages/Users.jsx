import { useState, useEffect } from 'react';
import { FiSearch, FiSettings, FiX, FiCheck } from 'react-icons/fi';
import PageHeader from '../components/PageHeader.jsx';
import Avatar from '../components/Avatar.jsx';
import Loader from '../components/Loader.jsx';
import ErrorState from '../components/ErrorState.jsx';
import { fApi } from '../api/index.js';
import useApi from '../hooks/useApi.js';
const ROLES = [['all', 'الكل'], ['admin', 'مدير'], ['moderator', 'مشرف'], ['support', 'دعم'], ['lawyer', 'محامٍ'], ['client', 'عميل']];
const PERMS = [['cms', 'المحتوى'], ['finances', 'المالية'], ['verifications', 'التوثيق'], ['users', 'المستخدمون'], ['system', 'النظام']];
const roleLabel = (r) => ({ admin: 'مدير', moderator: 'مشرف', support: 'دعم', lawyer: 'محامٍ', office: 'مكتب', client: 'عميل' }[r] || r);
const Users = () => {
  const [q, setQ] = useState(''); const [role, setRole] = useState('all'); const [edit, setEdit] = useState(null);
  const { data, loading, error, refetch } = useApi(() => fApi.users({ q, role }), [q, role]);
  const [rows, setRows] = useState([]); useEffect(() => { if (data) setRows(data); }, [data]);
  const save = async () => { const body = { role: edit.role, permissions: edit.permissions, status: edit.status }; setRows((r) => r.map((x) => (x.id === edit.id ? { ...x, ...body } : x))); const id = edit.id; setEdit(null); try { await fApi.updateUser(id, body); } catch { /* ignore */ } };
  const togglePerm = (p) => setEdit((e) => ({ ...e, permissions: e.permissions?.includes(p) ? e.permissions.filter((x) => x !== p) : [...(e.permissions || []), p] }));
  return (
    <div className="space-y-6">
      <PageHeader title="المستخدمون والصلاحيات (RBAC)" subtitle="تحكّم دقيق في الأدوار وصلاحيات الوصول" />
      <div className="card p-4"><div className="flex flex-col gap-3 lg:flex-row lg:items-center"><div className="relative flex-1"><FiSearch className="absolute ltr:left-3 rtl:right-3 top-1/2 -translate-y-1/2 text-ink-faint" size={16} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="بحث بالاسم أو البريد…" className="input ltr:pl-9 rtl:pr-9" /></div></div><div className="mt-3 flex flex-wrap gap-2">{ROLES.map(([k, l]) => (<button key={k} onClick={() => setRole(k)} className={`chip ${role === k ? 'bg-gold text-surface' : ''}`}>{l}</button>))}</div></div>
      {loading && <Loader />}{error && <ErrorState message={error} onRetry={refetch} />}
      {!loading && !error && (<div className="card overflow-x-auto"><table className="w-full min-w-[720px] text-sm"><thead><tr className="border-b border-white/10 text-ink-muted"><th className="p-4 text-start font-medium">المستخدم</th><th className="p-4 text-start font-medium">الدور</th><th className="p-4 text-start font-medium">الصلاحيات</th><th className="p-4 text-start font-medium">الحالة</th><th className="p-4" /></tr></thead><tbody>{rows.map((u) => (<tr key={u.id} className="border-b border-white/5"><td className="p-4"><div className="flex items-center gap-3"><Avatar seed={u.seed} size={36} /><div><p className="text-ink">{u.fullName}</p><p className="font-sans text-xs text-ink-faint" dir="ltr">{u.email}</p></div></div></td><td className="p-4"><span className="chip">{roleLabel(u.role)}</span></td><td className="p-4 text-ink-muted">{(u.permissions || []).length ? u.permissions.length + ' صلاحية' : '—'}</td><td className="p-4"><span className={`text-xs font-semibold ${u.status === 'active' ? 'text-ok' : 'text-danger'}`}>{u.status === 'active' ? 'نشط' : 'موقوف'}</span></td><td className="p-4"><button onClick={() => setEdit({ ...u, permissions: u.permissions || [] })} className="btn-ghost p-2"><FiSettings size={18} /></button></td></tr>))}</tbody></table></div>)}
      {edit && (<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"><div className="glass w-full max-w-md p-6"><div className="mb-4 flex items-center justify-between"><h3 className="font-bold text-ink">إدارة صلاحيات {edit.fullName}</h3><button onClick={() => setEdit(null)} className="btn-ghost p-2"><FiX size={18} /></button></div>
        <label className="mb-1.5 block text-sm text-ink-muted">الدور</label><select value={edit.role} onChange={(e) => setEdit((x) => ({ ...x, role: e.target.value }))} className="input mb-4">{['admin', 'moderator', 'support', 'lawyer', 'office', 'client'].map((r) => <option key={r} value={r} className="bg-surface-800">{roleLabel(r)}</option>)}</select>
        <p className="mb-2 text-sm text-ink-muted">صلاحيات الوحدات</p><div className="mb-4 flex flex-wrap gap-2">{PERMS.map(([k, l]) => { const on = edit.permissions?.includes(k); return (<button key={k} onClick={() => togglePerm(k)} className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition ${on ? 'border-gold bg-gold/15 text-gold' : 'border-white/10 text-ink-muted hover:border-gold/40'}`}>{on && <FiCheck size={13} />} {l}</button>); })}</div>
        <label className="mb-1.5 block text-sm text-ink-muted">الحالة</label><div className="mb-5 flex gap-2"><button onClick={() => setEdit((x) => ({ ...x, status: 'active' }))} className={`flex-1 rounded-lg border py-2 text-sm ${edit.status === 'active' ? 'border-ok bg-ok/10 text-ok' : 'border-white/10 text-ink-muted'}`}>نشط</button><button onClick={() => setEdit((x) => ({ ...x, status: 'suspended' }))} className={`flex-1 rounded-lg border py-2 text-sm ${edit.status === 'suspended' ? 'border-danger bg-danger/10 text-danger' : 'border-white/10 text-ink-muted'}`}>موقوف</button></div>
        <button onClick={save} className="btn-gold w-full">حفظ التغييرات</button>
      </div></div>)}
    </div>
  );
};
export default Users;

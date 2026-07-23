# محاميك — Egypt LawHub · Phase F: Admin Console & Platform Governance

المرحلة السادسة (الأخيرة) — لوحة تحكم الأدمن والحوكمة (11 شاشة) — Full-Stack
(Node + Express + MongoDB · React + Vite + Tailwind) بنظام تصميم **Legal Luxury**:
Surface `#121414` · Card `#1A1C1C` · Gold `#C9A24B` · IBM Plex.
> بها تكتمل الـ **55 شاشة** لمنظومة محاميك.

```
lawhub-phasef/
├── backend/    # REST API + MongoDB (Admin governance)
└── frontend/   # React (Admin console)
```

## 🖥️ الشاشات الـ 11
| # | الشاشة | المسار |
|---|--------|--------|
| 1 | لوحة الإشراف (Command Center) | `/` |
| 2 | التحليلات المتقدمة | `/analytics` |
| 3 | إدارة الاشتراكات | `/subscriptions` |
| 4 | المستخدمون والصلاحيات (RBAC) | `/users` |
| 5 | طابور التوثيق (كارنيه النقابة) | `/verifications` |
| 6 | إدارة الأخبار (CMS) | `/cms/news` |
| 7 | مكتبة الفيديو (CMS) | `/cms/videos` |
| 8 | مراقبة التقييمات (تحليل المشاعر) | `/reviews` |
| 9 | صحة النظام وسجلّات الخادم | `/system` |
| 10 | خطأ 404 | `*` |
| 11 | قريبًا (خارطة الطريق) | `/roadmap` |

## 🚀 التشغيل (تيرمينالين)
### 1) الخادم
```bash
cd backend && npm install && cp .env.example .env
npm run seed              # بيانات إدارية + حساب أدمن
npm run dev               # http://localhost:5000
```
### 2) الواجهة
```bash
cd frontend && npm install && npm run dev   # http://localhost:5195
```
**حساب الأدمن:** `admin@lawhub.eg` / `Admin@123`

## 🔐 الحوكمة والأمان
- **المصادقة**: JWT (Access + Refresh httpOnly cookie) + تجديد تلقائي.
- **RBAC**: كل مسارات `/admin/*` محميّة بـ `adminOnly` (admin / moderator / support).
- **الإجراءات الفعلية**: اعتماد/رفض التوثيق · تعديل الأدوار والصلاحيات · نشر/حذف مقالات · تبديل ظهور الفيديو · إدارة التقييمات · تجاوزات الاشتراكات.

## ✅ المراجعة (نجحت كلها)
كل نداءات الواجهة مطابقة لمسارات الخادم · ترابط كل الـ imports · صياغة الـ Backend سليمة · لا أخطاء `class`/أقواس.

المتطلبات: Node.js ≥ 18 + MongoDB.

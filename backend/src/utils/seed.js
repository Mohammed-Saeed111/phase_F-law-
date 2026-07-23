/** Seed Phase F: admin console data + admin account.  Run: npm run seed
 *  Login → admin@lawhub.eg / Admin@123 */
import 'dotenv/config';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import User from '../models/user.model.js';
import Subscription from '../models/subscription.model.js';
import Verification from '../models/verification.model.js';
import Article from '../models/article.model.js';
import Video from '../models/video.model.js';
import Review from '../models/review.model.js';
import ServerLog from '../models/log.model.js';
import { RoadmapModule, NotifySignup } from '../models/module.model.js';

const USERS = [
  { fullName: 'المستشار أحمد الجندي', email: 'ahmed@lawhub.eg', role: 'lawyer', seed: 'ahmed', city: 'القاهرة', status: 'active' },
  { fullName: 'المستشارة منى شعبان', email: 'mona@lawhub.eg', role: 'lawyer', seed: 'mona', city: 'الجيزة', status: 'active' },
  { fullName: 'كريم العميل', email: 'kareem@lawhub.eg', role: 'client', seed: 'kareem', city: 'القاهرة', status: 'active' },
  { fullName: 'سارة إبراهيم', email: 'sara@lawhub.eg', role: 'client', seed: 'sara', city: 'الإسكندرية', status: 'active' },
  { fullName: 'محمد المشرف', email: 'mod@lawhub.eg', role: 'moderator', seed: 'mod', city: 'القاهرة', status: 'active', permissions: ['cms', 'verifications'] },
  { fullName: 'نورا الدعم', email: 'support@lawhub.eg', role: 'support', seed: 'noura', city: 'القاهرة', status: 'active', permissions: ['users'] },
];
const SUBS = [
  { account: 'مكتب الجندي للمحاماة', seed: 'ahmed', plan: 'Firm', amount: 2499, cycle: 'monthly', status: 'active', renewsAt: '2026-08-14' },
  { account: 'المستشارة منى شعبان', seed: 'mona', plan: 'Elite', amount: 999, cycle: 'monthly', status: 'active', renewsAt: '2026-08-02' },
  { account: 'المستشار كريم عبد الحليم', seed: 'kareem', plan: 'Pro', amount: 499, cycle: 'yearly', status: 'trial', renewsAt: '2026-07-28' },
  { account: 'المستشار طارق منصور', seed: 'tarek', plan: 'Pro', amount: 499, cycle: 'monthly', status: 'past_due', renewsAt: '2026-07-10' },
];
const VERIFS = [
  { name: 'المستشار خالد الأحمدي', seed: 'khaled', email: 'khaled@lawhub.eg', barNumber: '778812', association: 'نقابة المحامين — الجيزة', specialization: 'ملكية فكرية', city: 'الجيزة', status: 'pending' },
  { name: 'المستشارة هدى كمال', seed: 'huda', email: 'huda@lawhub.eg', barNumber: '551203', association: 'نقابة المحامين — القاهرة', specialization: 'أحوال شخصية', city: 'القاهرة', status: 'pending' },
  { name: 'المستشار عمرو زكي', seed: 'amr', email: 'amr@lawhub.eg', barNumber: '990145', association: 'نقابة المحامين — الإسكندرية', specialization: 'جنائي', city: 'الإسكندرية', status: 'pending' },
];
const ARTICLES = [
  { title: 'تحديثات قانون العمل 2026', category: 'قانون العمل', excerpt: 'أبرز ما جاء في اللائحة التنفيذية.', body: 'النص الكامل للمقال…', status: 'published', readTime: 6, author: 'إدارة المحتوى' },
  { title: 'مسودة: أحكام النقض العقارية', category: 'عقاري', excerpt: 'تحت التحرير.', body: 'مسودة…', status: 'draft', readTime: 4, author: 'إدارة المحتوى' },
];
const VIDEOS = [
  { title: 'أساسيات المرافعة', category: 'المرافعات', instructor: 'أحمد الجندي', duration: '48:12', isPro: true, visible: true, views: 1240, thumb: 'lit' },
  { title: 'صياغة العقود التجارية', category: 'الصياغة', instructor: 'كريم عبد الحليم', duration: '36:40', isPro: true, visible: true, views: 980, thumb: 'draft' },
  { title: 'قانون الشركات الجديد', category: 'الشركات', instructor: 'منى شعبان', duration: '52:05', isPro: false, visible: false, views: 760, thumb: 'corp' },
];
const REVIEWS = [
  { author: 'محمد ع.', lawyer: 'أحمد الجندي', rating: 5, text: 'احترافية عالية ومتابعة دقيقة.', sentiment: 'positive', status: 'published' },
  { author: 'هبة م.', lawyer: 'منى شعبان', rating: 4, text: 'خدمة جيدة بشكل عام.', sentiment: 'neutral', status: 'published' },
  { author: 'أيمن س.', lawyer: 'طارق منصور', rating: 2, text: 'التواصل كان بطيئًا جدًا وغير مرضٍ.', sentiment: 'negative', status: 'disputed' },
  { author: 'ريم ك.', lawyer: 'أحمد الجندي', rating: 5, text: 'تجربة ممتازة ونتيجة رائعة.', sentiment: 'positive', status: 'published' },
];
const LOGS = [
  { level: 'info', code: 200, method: 'GET', path: '/api/lawyers', ms: 92, message: 'OK' },
  { level: 'info', code: 201, method: 'POST', path: '/api/consultations', ms: 140, message: 'created' },
  { level: 'warn', code: 429, method: 'POST', path: '/api/auth/login', ms: 12, message: 'rate limited' },
  { level: 'error', code: 500, method: 'GET', path: '/api/reports/heavy', ms: 2100, message: 'timeout aggregating' },
  { level: 'info', code: 200, method: 'PATCH', path: '/api/transactions/x/pay', ms: 110, message: 'escrow ok' },
  { level: 'warn', code: 401, method: 'GET', path: '/api/admin/users', ms: 8, message: 'unauthorized' },
];
const MODULES = [
  { title: 'التوثيق عبر البلوك تشين (Notary)', description: 'توثيق العقود على سلسلة كتل عامة لضمان عدم التلاعب.', icon: 'FiLink', eta: 'الربع الأول 2027' },
  { title: 'المساعد القانوني الذكي (Copilot)', description: 'مساعد بالذكاء الاصطناعي يجيب على الاستفسارات القانونية فورًا.', icon: 'FiCpu', eta: 'الربع الثاني 2027' },
  { title: 'المحكمة الافتراضية', description: 'جلسات تقاضي مرئية مدمجة بالكامل داخل المنصة.', icon: 'FiVideo', eta: 'الربع الثالث 2027' },
];

const run = async () => {
  await connectDB();
  console.log('🧹 Clearing…');
  await Promise.all([User.deleteMany({}), Subscription.deleteMany({}), Verification.deleteMany({}), Article.deleteMany({}), Video.deleteMany({}), Review.deleteMany({}), ServerLog.deleteMany({}), RoadmapModule.deleteMany({}), NotifySignup.deleteMany({})]);
  const admin = new User({ fullName: 'مدير المنصة', email: 'admin@lawhub.eg', password: 'Admin@123', role: 'admin', seed: 'admin', city: 'القاهرة', permissions: ['cms', 'finances', 'verifications', 'users', 'system'] });
  await admin.save();
  for (const u of USERS) { const doc = new User({ ...u, password: 'User@123' }); await doc.save(); }
  await Subscription.insertMany(SUBS);
  await Verification.insertMany(VERIFS);
  await Article.insertMany(ARTICLES);
  await Video.insertMany(VIDEOS);
  await Review.insertMany(REVIEWS);
  await ServerLog.insertMany(LOGS);
  await RoadmapModule.insertMany(MODULES);
  console.log('🌱 Seed complete. Login → admin@lawhub.eg / Admin@123');
  await mongoose.disconnect(); process.exit(0);
};
run().catch((e) => { console.error(e); process.exit(1); });

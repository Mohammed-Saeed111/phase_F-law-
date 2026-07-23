import { http, setToken } from './client.js';
const withId = (d) => (d ? { ...d, id: d._id ?? d.id } : d);
const withIds = (a = []) => a.map(withId);
export { setToken };
export const authApi = { login: (p) => http.post('/auth/login', p), refresh: () => http.post('/auth/refresh'), logout: () => http.post('/auth/logout'), me: () => http.get('/auth/me') };
export const fApi = {
  overview: () => http.get('/admin/overview'),
  analytics: () => http.get('/admin/analytics'),
  subscriptions: async () => withIds((await http.get('/admin/subscriptions')).subscriptions),
  updateSubscription: (id, body) => http.patch(`/admin/subscriptions/${id}`, body),
  users: async (params) => withIds((await http.get('/admin/users', params)).users),
  updateUser: async (id, body) => withId((await http.patch(`/admin/users/${id}`, body)).user),
  verifications: async (params) => withIds((await http.get('/admin/verifications', params)).verifications),
  reviewVerification: (id, body) => http.patch(`/admin/verifications/${id}`, body),
  articles: async () => withIds((await http.get('/admin/articles')).articles),
  createArticle: async (body) => withId((await http.post('/admin/articles', body)).article),
  updateArticle: async (id, body) => withId((await http.patch(`/admin/articles/${id}`, body)).article),
  deleteArticle: (id) => http.del(`/admin/articles/${id}`),
  videos: async () => withIds((await http.get('/admin/videos')).videos),
  updateVideo: async (id, body) => withId((await http.patch(`/admin/videos/${id}`, body)).video),
  reviews: async () => { const d = await http.get('/admin/reviews'); return { reviews: withIds(d.reviews), sentiment: d.sentiment }; },
  moderateReview: (id, status) => http.patch(`/admin/reviews/${id}`, { status }),
  health: () => http.get('/admin/health'),
  roadmap: async () => withIds((await http.get('/admin/roadmap')).modules),
  notify: (body) => http.post('/admin/notify', body),
};

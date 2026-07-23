import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import Logo from './components/Logo.jsx';
import Login from './pages/Login.jsx';
import AdminLayout from './layouts/AdminLayout.jsx';
import Overview from './pages/Overview.jsx';
import Analytics from './pages/Analytics.jsx';
import Subscriptions from './pages/Subscriptions.jsx';
import Users from './pages/Users.jsx';
import Verifications from './pages/Verifications.jsx';
import NewsCMS from './pages/NewsCMS.jsx';
import VideoCMS from './pages/VideoCMS.jsx';
import Reviews from './pages/Reviews.jsx';
import System from './pages/System.jsx';
import Roadmap from './pages/Roadmap.jsx';
import NotFound from './pages/NotFound.jsx';
const App = () => {
  const { authed, loading } = useAuth();
  if (loading) return <div className="flex min-h-screen items-center justify-center bg-surface"><Logo size={80} /></div>;
  if (!authed) return <Routes><Route path="*" element={<Login />} /></Routes>;
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route path="/" element={<Overview />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/subscriptions" element={<Subscriptions />} />
        <Route path="/users" element={<Users />} />
        <Route path="/verifications" element={<Verifications />} />
        <Route path="/cms/news" element={<NewsCMS />} />
        <Route path="/cms/videos" element={<VideoCMS />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/system" element={<System />} />
        <Route path="/roadmap" element={<Roadmap />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};
export default App;

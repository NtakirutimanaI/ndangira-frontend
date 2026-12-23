import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Listings from './pages/Listings';
import ListingDetail from './pages/ListingDetail';
import Search from './pages/Search';
import Jobs from './pages/Jobs';
import Advertise from './pages/Advertise';
import Login from './pages/Login';
import Register from './pages/Register';
import Subscribe from './pages/Subscribe';
import KeepKigaliClean from './pages/KeepKigaliClean';
import Info from './pages/Info';
import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import PreviewBar from './components/PreviewBar';
import FloatingActions from './components/FloatingActions';
import { LoadingSpinner } from './components/LoadingSpinner';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));

const App = () => {
  const { pathname } = useLocation();
  const isDashboard = pathname === '/dashboard' || pathname === '/admin';
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);
  return (
    <>
      <Header pinned={pathname === '/admin'} />
      <div id="content" tabIndex={-1} className="outline-none">
        <Suspense fallback={<div className="page"><LoadingSpinner /></div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/listings" element={<Listings />} />
            <Route path="/listings/:id" element={<ListingDetail />} />
            <Route path="/search" element={<Search />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/advertise" element={<Advertise />} />
            <Route path="/keep-kigali-clean" element={<KeepKigaliClean />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/subscribe" element={<Subscribe />} />
            {['about', 'how-it-works', 'blog', 'help', 'contact', 'faq', 'privacy', 'terms'].map((p) => (
              <Route key={p} path={`/${p}`} element={<Info page={p} />} />
            ))}
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </div>
      {!isDashboard && <Footer />}
      {!isDashboard && <FloatingActions />}
      <PreviewBar />
    </>
  );
};

export default App;

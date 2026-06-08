import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import CafeListPage from './pages/CafeListPage';
import CafeDetailPage from './pages/CafeDetailPage';
import DessertPage from './pages/DessertPage';
import AIPage from './pages/AIPage';
import AdminPage from './pages/AdminPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/cafes" element={<CafeListPage />} />
        <Route path="/cafes/:id" element={<CafeDetailPage />} />
        <Route path="/desserts" element={<DessertPage />} />
        <Route path="/ai" element={<AIPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}

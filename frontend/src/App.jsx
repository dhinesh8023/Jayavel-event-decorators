import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { PlatformProvider } from './context/PlatformContext';
import { CinematicPreloader } from './components/CinematicPreloader';
import { CurtainTransition } from './components/CurtainTransition';
import { HomePage } from './pages/HomePage';

const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));
const EntrancePage = lazy(() => import('./pages/EntrancePage').then((m) => ({ default: m.EntrancePage })));
const StageVideosPage = lazy(() => import('./pages/StageVideosPage').then((m) => ({ default: m.StageVideosPage })));

function AppRoutes() {
  const location = useLocation();
  return (
    <>
      <CurtainTransition routeKey={location.pathname} />
      <Suspense fallback={<div style={{ minHeight: '100vh', background: '#F7F5F0' }} />}>
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/decorations/entrance" element={<EntrancePage />} />
          <Route path="/decorations/stage-videos" element={<StageVideosPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default function App() {
  return (
    <PlatformProvider>
      <CinematicPreloader />
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </PlatformProvider>
  );
}

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PlatformProvider } from './context/PlatformContext';
import { CinematicPreloader } from './components/CinematicPreloader';
import { HomePage } from './pages/HomePage';
import { AdminPage } from './pages/AdminPage';
import { EntrancePage } from './pages/EntrancePage';
import { StageVideosPage } from './pages/StageVideosPage';

export default function App() {
  return (
    <PlatformProvider>
      <CinematicPreloader />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/decorations/entrance" element={<EntrancePage />} />
          <Route path="/decorations/stage-videos" element={<StageVideosPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </PlatformProvider>
  );
}

import { Navbar } from '../components/Navbar';
import { FloatingActions } from '../components/FloatingActions';
import { PortalGuideModal } from '../components/PortalGuideModal';
import { Scene } from '../three/Scene';
import { usePlatform } from '../context/PlatformContext';

export function MainLayout({ children }) {
  const { immersivePreview, setImmersivePreview, portalInfoOpen, setPortalInfoOpen } = usePlatform();

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Continuous Fixed Three.js 3D Environment using exact Model 01.jpeg */}
      <Scene />

      <Navbar />

      {/* When 3D View toggle is active, fade foreground content cleanly so user can inspect the live 3D environment */}
      <main
        className="content-foreground"
        style={{
          opacity: immersivePreview ? 0.08 : 1,
          pointerEvents: immersivePreview ? 'none' : 'auto',
          transition: 'opacity 0.45s ease'
        }}
      >
        {children}
      </main>

      {immersivePreview && (
        <div
          style={{
            position: 'fixed',
            bottom: '1.5rem',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 50
          }}
        >
          <button
            type="button"
            onClick={() => setImmersivePreview(false)}
            className="btn-gold"
          >
            Exit 3D Preview &amp; Return to Content
          </button>
        </div>
      )}

      <FloatingActions />

      <PortalGuideModal
        open={portalInfoOpen}
        onClose={() => setPortalInfoOpen(false)}
      />
    </div>
  );
}

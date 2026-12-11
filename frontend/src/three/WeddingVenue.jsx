import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';

export const VENUE_ZONES = [
  { id: 'home', label: 'EXPLORE WEDDINGS', z: 4, sectionId: 'home' },
  { id: 'decorations', label: 'EVENT DECORATION', z: -4, sectionId: 'decorations' },
  { id: 'catalogue', label: 'OUR COLLECTION (32)', z: -12, sectionId: 'jsd-catalogue' },
  { id: 'catering', label: 'CATERING HALL', z: -20, sectionId: 'catering' },
  { id: 'gallery', label: 'GALLERY', z: -28, sectionId: 'reviews' },
  { id: 'about', label: 'ABOUT JAYAVEL', z: -36, sectionId: 'about' },
  { id: 'booking', label: 'BOOK YOUR EVENT', z: -44, sectionId: 'booking' }
];

/**
 * Connected 7-Zone 3D Luxury Wedding Venue
 * 1. Grand Wedding Entrance (z: 4)
 * 2. Luxury Wedding Mandap (z: -4)
 * 3. Event Decoration Exhibition (z: -12)
 * 4. Premium Catering Hall (z: -20)
 * 5. Wedding Photography Gallery (z: -28)
 * 6. Jayavel Brand Experience (z: -36)
 * 7. Reception & Booking Lounge (z: -44)
 */
export function WeddingVenue({ isMobile = false }) {
  const ringRef = useRef(null);

  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.12;
    }
  });

  const navigateToZone = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <group>
      {/* Continuous Ivory Marble Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.2, -20]} receiveShadow={!isMobile}>
        <planeGeometry args={[32, 110]} />
        <meshStandardMaterial color="#F7F5F0" roughness={0.35} metalness={0.08} />
      </mesh>

      {/* Zone 1: Grand Wedding Entrance Floral Arch */}
      <group position={[0, -0.2, 4]}>
        <mesh position={[-2.6, 0, 0]}>
          <cylinderGeometry args={[0.16, 0.2, 4, 16]} />
          <meshStandardMaterial color="#E8DFD0" roughness={0.4} />
        </mesh>
        <mesh position={[2.6, 0, 0]}>
          <cylinderGeometry args={[0.16, 0.2, 4, 16]} />
          <meshStandardMaterial color="#E8DFD0" roughness={0.4} />
        </mesh>
        <mesh position={[0, 2.0, 0]}>
          <torusGeometry args={[2.6, 0.16, 12, 36, Math.PI]} />
          <meshStandardMaterial color="#C6AE8C" roughness={0.3} metalness={0.35} />
        </mesh>
      </group>

      {/* Zone 2: Luxury Wedding Mandap */}
      <group position={[0, -0.4, -4]}>
        <mesh position={[0, -1.65, 0]}>
          <cylinderGeometry args={[3.4, 3.7, 0.3, 32]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.25} />
        </mesh>
        <mesh ref={ringRef} position={[0, 1.8, 0]}>
          <torusGeometry args={[2.2, 0.08, 12, 48]} />
          <meshStandardMaterial color="#C6AE8C" roughness={0.25} metalness={0.5} />
        </mesh>
      </group>

      {/* Zone 3: Event Decoration Exhibition Pedestals */}
      {[-10, -14].map((zPos) => (
        <group key={zPos} position={[0, -1.3, zPos]}>
          <mesh position={[-3.2, 0, 0]}>
            <boxGeometry args={[1.1, 1.8, 1.1]} />
            <meshStandardMaterial color="#E8DFD0" roughness={0.35} />
          </mesh>
          <mesh position={[3.2, 0, 0]}>
            <boxGeometry args={[1.1, 1.8, 1.1]} />
            <meshStandardMaterial color="#E8DFD0" roughness={0.35} />
          </mesh>
        </group>
      ))}

      {/* Zone 4: Premium Catering Hall Dining Tables */}
      {[-19, -22].map((zPos) => (
        <group key={zPos} position={[0, -1.45, zPos]}>
          <mesh position={[-2.8, 0, 0]}>
            <cylinderGeometry args={[1.15, 1.15, 0.12, 24]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.25} />
          </mesh>
          <mesh position={[2.8, 0, 0]}>
            <cylinderGeometry args={[1.15, 1.15, 0.12, 24]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.25} />
          </mesh>
        </group>
      ))}

      {/* Zone 5: Photography Gallery Frames */}
      {[-27, -30].map((zPos) => (
        <group key={zPos} position={[0, 0.2, zPos]}>
          <mesh position={[-3.8, 0, 0]} rotation={[0, 0.3, 0]}>
            <boxGeometry args={[0.12, 2.2, 1.6]} />
            <meshStandardMaterial color="#C6AE8C" roughness={0.3} metalness={0.4} />
          </mesh>
          <mesh position={[3.8, 0, 0]} rotation={[0, -0.3, 0]}>
            <boxGeometry args={[0.12, 2.2, 1.6]} />
            <meshStandardMaterial color="#C6AE8C" roughness={0.3} metalness={0.4} />
          </mesh>
        </group>
      ))}

      {/* Zone 7: Reception & Booking Lounge Desk */}
      <group position={[0, -1.4, -44]}>
        <mesh>
          <boxGeometry args={[3.4, 1.1, 1.0]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.22} metalness={0.12} />
        </mesh>
      </group>

      {/* Architectural Ivory Pillars & Interactive 3D Zone Signposts */}
      {VENUE_ZONES.map((zone) => (
        <group key={zone.id} position={[0, 0, zone.z]}>
          <mesh position={[-4.2, 0, 0]}>
            <cylinderGeometry args={[0.2, 0.26, 4.6, isMobile ? 10 : 18]} />
            <meshStandardMaterial color="#F7F5F0" roughness={0.45} metalness={0.05} />
          </mesh>
          <mesh position={[4.2, 0, 0]}>
            <cylinderGeometry args={[0.2, 0.26, 4.6, isMobile ? 10 : 18]} />
            <meshStandardMaterial color="#F7F5F0" roughness={0.45} metalness={0.05} />
          </mesh>
          {!isMobile && (
            <Html position={[3.4, 1.4, 0]} center distanceFactor={14}>
              <button
                type="button"
                onClick={() => navigateToZone(zone.sectionId)}
                style={{
                  padding: '0.32rem 0.7rem',
                  borderRadius: '999px',
                  border: '1px solid #C6AE8C',
                  background: 'rgba(255, 255, 255, 0.9)',
                  color: '#292929',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  boxShadow: '0 6px 16px rgba(41, 41, 41, 0.14)'
                }}
              >
                {zone.label}
              </button>
            </Html>
          )}
        </group>
      ))}
    </group>
  );
}

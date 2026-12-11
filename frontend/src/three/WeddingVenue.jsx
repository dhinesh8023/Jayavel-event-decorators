import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';

export const VENUE_ZONES = [
  { id: 'entrance', label: '1. Grand Entrance', taLabel: '1. வரவேற்பு நுழைவாயில்', z: 8, camZ: 14, subtitle: 'JAYAVEL WEDDING EVENTS & CATERING' },
  { id: 'mandap', label: '2. Wedding Mandap', taLabel: '2. திருமண மண்டபம்', z: -6, camZ: 0, subtitle: 'Royal Stage & Floral Architecture' },
  { id: 'showroom', label: '3. 32 JSD Showroom', taLabel: '3. 32 JSD அலங்காரங்கள்', z: -20, camZ: -14, subtitle: 'Interactive 32 Stage Models (₹15,000–₹35,000)' },
  { id: 'catering', label: '4. Catering Hall', taLabel: '4. சமையல் மண்டபம்', z: -34, camZ: -28, subtitle: 'South & North Indian Veg & Non-Veg Dining' },
  { id: 'gallery', label: '5. Photo Gallery', taLabel: '5. புகைப்படக் கூடம்', z: -48, camZ: -42, subtitle: 'Real Celebrations & Client Reviews' },
  { id: 'about', label: '6. About Jayavel', taLabel: '6. எங்களைப் பற்றி', z: -62, camZ: -56, subtitle: 'Owner M. Jayavel & Co-Owner J. Sudha' },
  { id: 'booking', label: '7. Booking Lounge', taLabel: '7. முன்பதிவு மையம்', z: -76, camZ: -70, subtitle: 'Reserve Your Date & WhatsApp Enquiry' }
];

/**
 * Connected 7-Zone 3D Luxury Wedding Venue
 * Primary interactive 3D world with spatial corridors, arches, mandap, showroom,
 * catering hall, photo gallery, brand experience, and reception desk.
 */
export function WeddingVenue({ isMobile = false, activeZone = 'entrance', onSelectZone, language = 'en' }) {
  const ringRef = useRef(null);

  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.14;
    }
  });

  return (
    <group>
      {/* Continuous Ivory Marble Walkway & Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.2, -34]} receiveShadow={!isMobile}>
        <planeGeometry args={[36, 120]} />
        <meshStandardMaterial color="#F7F5F0" roughness={0.32} metalness={0.08} />
      </mesh>
      {/* Champagne Center Carpet Runner */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.18, -34]}>
        <planeGeometry args={[2.6, 105]} />
        <meshStandardMaterial color="#E8DFD0" roughness={0.55} />
      </mesh>

      {/* Zone 1: Grand Wedding Entrance Floral Arch (z: 8) */}
      <group position={[0, -0.2, 8]}>
        <mesh position={[-2.8, 0, 0]}>
          <cylinderGeometry args={[0.18, 0.22, 4.2, 16]} />
          <meshStandardMaterial color="#E8DFD0" roughness={0.4} />
        </mesh>
        <mesh position={[2.8, 0, 0]}>
          <cylinderGeometry args={[0.18, 0.22, 4.2, 16]} />
          <meshStandardMaterial color="#E8DFD0" roughness={0.4} />
        </mesh>
        <mesh position={[0, 2.1, 0]}>
          <torusGeometry args={[2.8, 0.18, 12, 36, Math.PI]} />
          <meshStandardMaterial color="#C6AE8C" roughness={0.3} metalness={0.35} />
        </mesh>
      </group>

      {/* Zone 2: Luxury Wedding Mandap (z: -6) */}
      <group position={[0, -0.4, -6]}>
        <mesh position={[0, -1.65, 0]}>
          <cylinderGeometry args={[3.6, 3.9, 0.32, 32]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.25} />
        </mesh>
        <mesh ref={ringRef} position={[0, 1.9, 0]}>
          <torusGeometry args={[2.3, 0.09, 12, 48]} />
          <meshStandardMaterial color="#C6AE8C" roughness={0.25} metalness={0.5} />
        </mesh>
      </group>

      {/* Zone 3: Decoration Exhibition Showroom Pedestals (z: -20) */}
      {[-18, -22].map((zPos) => (
        <group key={zPos} position={[0, -1.3, zPos]}>
          <mesh position={[-3.3, 0, 0]} onClick={() => onSelectZone?.('showroom')}>
            <boxGeometry args={[1.15, 1.8, 1.15]} />
            <meshStandardMaterial color="#E8DFD0" roughness={0.35} />
          </mesh>
          <mesh position={[3.3, 0, 0]} onClick={() => onSelectZone?.('showroom')}>
            <boxGeometry args={[1.15, 1.8, 1.15]} />
            <meshStandardMaterial color="#E8DFD0" roughness={0.35} />
          </mesh>
        </group>
      ))}

      {/* Zone 4: South Indian Catering Hall Dining Tables (z: -34) */}
      {[-32, -36].map((zPos) => (
        <group key={zPos} position={[0, -1.45, zPos]}>
          <mesh position={[-2.9, 0, 0]} onClick={() => onSelectZone?.('catering')}>
            <cylinderGeometry args={[1.2, 1.2, 0.12, 24]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.25} />
          </mesh>
          <mesh position={[2.9, 0, 0]} onClick={() => onSelectZone?.('catering')}>
            <cylinderGeometry args={[1.2, 1.2, 0.12, 24]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.25} />
          </mesh>
        </group>
      ))}

      {/* Zone 5: Wedding Photography Gallery Frames (z: -48) */}
      {[-46, -50].map((zPos) => (
        <group key={zPos} position={[0, 0.2, zPos]}>
          <mesh position={[-3.8, 0, 0]} rotation={[0, 0.3, 0]} onClick={() => onSelectZone?.('gallery')}>
            <boxGeometry args={[0.12, 2.2, 1.6]} />
            <meshStandardMaterial color="#C6AE8C" roughness={0.3} metalness={0.4} />
          </mesh>
          <mesh position={[3.8, 0, 0]} rotation={[0, -0.3, 0]} onClick={() => onSelectZone?.('gallery')}>
            <boxGeometry args={[0.12, 2.2, 1.6]} />
            <meshStandardMaterial color="#C6AE8C" roughness={0.3} metalness={0.4} />
          </mesh>
        </group>
      ))}

      {/* Zone 7: Reception & Booking Lounge Desk (z: -76) */}
      <group position={[0, -1.4, -76]} onClick={() => onSelectZone?.('booking')}>
        <mesh>
          <boxGeometry args={[3.6, 1.1, 1.05]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.22} metalness={0.12} />
        </mesh>
      </group>

      {/* Architectural Ivory Pillars & Interactive 3D Zone Signposts */}
      {VENUE_ZONES.map((zone) => {
        const isCurrent = activeZone === zone.id;
        return (
          <group key={zone.id} position={[0, 0, zone.z]}>
            <mesh position={[-4.4, 0, 0]}>
              <cylinderGeometry args={[0.2, 0.26, 4.6, isMobile ? 10 : 18]} />
              <meshStandardMaterial color="#F7F5F0" roughness={0.45} metalness={0.05} />
            </mesh>
            <mesh position={[4.4, 0, 0]}>
              <cylinderGeometry args={[0.2, 0.26, 4.6, isMobile ? 10 : 18]} />
              <meshStandardMaterial color="#F7F5F0" roughness={0.45} metalness={0.05} />
            </mesh>
            <Html position={[isMobile ? 0 : 3.2, isMobile ? 1.85 : 1.35, 0]} center distanceFactor={14}>
              <button
                type="button"
                onClick={() => onSelectZone?.(zone.id)}
                style={{
                  padding: '0.36rem 0.78rem',
                  borderRadius: '999px',
                  border: isCurrent ? '2px solid #8C6B3B' : '1px solid #C6AE8C',
                  background: isCurrent ? '#8C6B3B' : 'rgba(255, 255, 255, 0.92)',
                  color: isCurrent ? '#FFFFFF' : '#292929',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  boxShadow: '0 6px 18px rgba(41, 41, 41, 0.16)'
                }}
              >
                {language === 'ta' ? zone.taLabel : zone.label}
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

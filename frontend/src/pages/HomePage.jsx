import { useEffect, useState } from 'react';
import { MainLayout } from '../layouts/MainLayout';
import { HomeSection } from '../sections/HomeSection';
import { AboutSection } from '../sections/AboutSection';
import { DecorationsSection } from '../sections/DecorationsSection';
import { CateringSection } from '../sections/CateringSection';
import { PackagesSection } from '../sections/PackagesSection';
import { HowItWorksSection } from '../sections/HowItWorksSection';
import { ReviewsSection } from '../sections/ReviewsSection';
import { BookingSection } from '../sections/BookingSection';
import { ContactSection } from '../sections/ContactSection';

export function HomePage() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setScrollProgress(total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <MainLayout>
      {/* Top Scroll Progress Indicator */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          zIndex: 60,
          background: 'rgba(197, 164, 109, 0.18)',
          pointerEvents: 'none'
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${scrollProgress}%`,
            background: 'linear-gradient(90deg, #C5A46D, #542C35)',
            transition: 'width 0.1s linear'
          }}
        />
      </div>

      <HomeSection />
      <AboutSection />
      <DecorationsSection />
      <CateringSection />
      <PackagesSection />
      <HowItWorksSection />
      <ReviewsSection />
      <BookingSection />
      <ContactSection />
    </MainLayout>
  );
}

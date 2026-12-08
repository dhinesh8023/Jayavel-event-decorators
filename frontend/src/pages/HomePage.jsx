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
  return (
    <MainLayout>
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

import { StickyHeader } from './components/StickyHeader';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { VisionMissionSection } from './sections/VisionMissionSection';
import { OpportunitySection } from './sections/OpportunitySection';
import { CsrActivitySection } from './sections/CsrActivitySection';
import { CareersSection } from './sections/CareersSection';
import { ProductsSection } from './sections/ProductsSection';
import { OrdersSection } from './sections/OrdersSection';
import { PaymentsSection } from './sections/PaymentsSection';
import { ContactSection } from './sections/ContactSection';
import { CommentsSection } from './sections/CommentsSection';
import { FooterSection } from './sections/FooterSection';

export function DelightGoPage() {
  return (
    <div className="min-h-screen bg-background">
      <StickyHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <VisionMissionSection />
        <OpportunitySection />
        <CsrActivitySection />
        <CareersSection />
        <ProductsSection />
        <OrdersSection />
        <PaymentsSection />
        <ContactSection />
        <CommentsSection />
      </main>
      <FooterSection />
    </div>
  );
}

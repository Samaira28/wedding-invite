import { useEffect, useState } from 'react';
import { FamilyContactCard } from './components/FamilyContactCard';
import { HeroBlessingsCard } from './components/HeroBlessingsCard';
import { ItineraryCard } from './components/ItineraryCard';
import { MobileBottomNav } from './components/MobileBottomNav';
import { RoyalBackdropPanel } from './components/RoyalBackdropPanel';
import { RsvpBlessingsCard } from './components/RsvpBlessingsCard';
import { SecretMissionModal } from './components/SecretMissionModal';
import { VenuesCard } from './components/VenuesCard';
import { WardrobeCard } from './components/WardrobeCard';

const SECTION_IDS = ['blessings', 'events', 'venues', 'wardrobe', 'wishes', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('blessings');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2A1B1E]">
      {/* Mobile Hero Splash Card (< 1024px) */}
      <div className="lg:hidden">
        <RoyalBackdropPanel
          variant="mobile"
          onExploreClick={() => scrollToSection('blessings')}
        />
      </div>

      {/* Desktop Split-Screen Sticky Layout (lg: 45% Left Sticky / 55% Right Scrollable) */}
      <div className="lg:flex lg:items-start">
        <aside
          aria-label="Couple Portrait and Wedding Date"
          className="hidden lg:block lg:w-[45%] lg:sticky lg:top-0 lg:h-screen shrink-0"
        >
          <RoyalBackdropPanel
            variant="desktop"
            activeSection={activeSection}
            onNavigate={scrollToSection}
          />
        </aside>

        {/* Right Scrollable Panel (Desktop 55%) / Stacked Card Deck (Mobile 100%) */}
        <main className="w-full lg:w-[55%] px-4 sm:px-8 lg:px-10 xl:px-14 pt-6 sm:pt-10 pb-24 lg:pb-16">
          <div className="max-w-2xl mx-auto space-y-6 sm:space-y-8">
            <HeroBlessingsCard />
            <ItineraryCard />
            <VenuesCard />
            <WardrobeCard />
            <SecretMissionModal />
            <RsvpBlessingsCard />
            <FamilyContactCard />

            <footer className="pt-4 pb-2 text-center text-xs text-[#5A4347]">
              <p className="font-serif italic text-sm text-[#6B1D2F]">
                With love, Rahul &amp; Samaira · 10 February, 2027
              </p>
              <p className="mt-1">Sharma &amp; Baronia Families · Mandla &amp; Pune</p>
            </footer>
          </div>
        </main>
      </div>

      {/* Sticky Glassmorphism Mobile Bottom Navigation Bar */}
      <MobileBottomNav activeSection={activeSection} onSelect={scrollToSection} />
    </div>
  );
}

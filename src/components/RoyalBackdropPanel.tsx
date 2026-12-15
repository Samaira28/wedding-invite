import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { COUPLE_INFO } from '../data/weddingData';
import { BrideGroomIllustration } from './WeddingArtwork';

const COUPLE_ARTWORK_SRC = '/assets/aistudio/Gemini_Generated_Image_ecv0jiecv0jiecv0_1a453afc.png';

const GOLDEN_MOTES = [
  { top: '8%', left: '12%', size: 4, delay: '0s' },
  { top: '16%', left: '84%', size: 5, delay: '1.2s' },
  { top: '26%', left: '22%', size: 3, delay: '2.4s' },
  { top: '36%', left: '88%', size: 4, delay: '0.8s' },
  { top: '48%', left: '10%', size: 5, delay: '1.9s' },
  { top: '58%', left: '80%', size: 3, delay: '3.1s' },
];

interface RoyalBackdropPanelProps {
  variant: 'desktop' | 'mobile';
  onExploreClick?: () => void;
  activeSection?: string;
  onNavigate?: (id: string) => void;
}

export function RoyalBackdropPanel({
  variant,
  onExploreClick,
  activeSection,
  onNavigate,
}: RoyalBackdropPanelProps) {
  const isMobile = variant === 'mobile';
  const [imgError, setImgError] = useState(false);

  const navItems = [
    { id: 'blessings', label: 'Blessings' },
    { id: 'events', label: 'Events' },
    { id: 'venues', label: 'Venues' },
    { id: 'wardrobe', label: 'Wardrobe' },
    { id: 'wishes', label: 'Wishes' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <div
      className={`relative overflow-hidden bg-[#FAF6EE] text-[#2A1B1E] flex flex-col justify-between border-r border-[#C59B27]/25 ${
        isMobile ? 'min-h-[92svh]' : 'h-full w-full'
      }`}
    >
      {/* Top Full-Bleed Bride & Groom Watercolor Illustration */}
      <div className={`relative w-full overflow-hidden ${isMobile ? 'h-[54svh] min-h-[340px]' : 'h-[62%] min-h-[360px]'}`}>
        {!imgError ? (
          <img
            src={COUPLE_ARTWORK_SRC}
            alt="Watercolor illustration of Rahul and Samaira holding hands in traditional crimson and ivory wedding attire"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-[center_22%] select-none"
          />
        ) : (
          <div className="w-full h-full bg-[#6B1D2F] flex items-center justify-center p-6">
            <BrideGroomIllustration className="w-full max-w-[260px] h-auto" />
          </div>
        )}

        {/* Seamless watercolor edge fade into ivory paper */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FAF6EE] via-[#FAF6EE]/75 to-transparent"
          aria-hidden="true"
        />

        {/* Floating Golden Particles */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {GOLDEN_MOTES.map((mote, index) => (
            <span
              key={index}
              className="absolute rounded-full bg-[#E5C76B] animate-float-slow"
              style={{
                top: mote.top,
                left: mote.left,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
                animationDelay: mote.delay,
                boxShadow: '0 0 8px rgba(197, 155, 39, 0.75)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Subtle gold inner border around lower paper panel */}
      <div
        className="pointer-events-none absolute inset-3 border border-[#C59B27]/30 rounded-2xl"
        aria-hidden="true"
      />

      {/* Lower Editorial Typography & Date Zone */}
      <div
        className={`relative z-10 flex-1 flex flex-col justify-between items-center text-center px-6 sm:px-8 ${
          isMobile ? 'pb-8 pt-1' : 'pb-7 pt-2'
        }`}
      >
        <div className="max-w-md mx-auto">
          <p className="text-xs sm:text-sm text-[#5A4347] leading-relaxed">
            {COUPLE_INFO.tagline}
          </p>

          <h2 className="mt-2.5 font-serif text-4xl sm:text-[2.75rem] xl:text-5xl font-semibold tracking-tight text-[#6B1D2F]">
            Rahul <span className="text-[#C59B27] italic font-normal">&amp;</span> Samaira
          </h2>

          <div className="mt-3 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#C59B27]/55" />
            <p className="text-xs sm:text-sm tracking-[0.2em] uppercase text-[#9A7214] font-semibold">
              Tie The Knot On · {COUPLE_INFO.mainDateDisplay}
            </p>
            <span className="h-px w-10 bg-[#C59B27]/55" />
          </div>
        </div>

        {/* Bottom Zone: Mobile Explore CTA OR Desktop Quick Jump Navigation */}
        <div className="w-full flex flex-col items-center mt-5">
          {isMobile ? (
            <button
              type="button"
              onClick={onExploreClick}
              className="min-h-[48px] inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#6B1D2F] text-[#FDFBF7] text-sm font-semibold shadow-md hover:bg-[#4A101D] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
            >
              <span>Explore Invite</span>
              <ArrowDown className="w-4 h-4 text-[#E5C76B]" />
            </button>
          ) : (
            <nav
              aria-label="Invitation sections"
              className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-3 border-t border-[#C59B27]/25 w-full max-w-md"
            >
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate?.(item.id)}
                    className={`py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 border-b-2 focus-visible:outline-2 focus-visible:outline-[#C59B27] ${
                      isActive
                        ? 'text-[#6B1D2F] border-[#6B1D2F] font-semibold'
                        : 'text-[#5A4347] border-transparent hover:text-[#6B1D2F]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}

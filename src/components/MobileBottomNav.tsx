import { CalendarDays, HeartHandshake, MapPin, PhoneCall, Shirt } from 'lucide-react';

interface MobileBottomNavProps {
  activeSection: string;
  onSelect: (sectionId: string) => void;
}

const MOBILE_TABS = [
  { id: 'events', label: 'Events', icon: CalendarDays },
  { id: 'venues', label: 'Venues', icon: MapPin },
  { id: 'wardrobe', label: 'Wardrobe', icon: Shirt },
  { id: 'wishes', label: 'Wishes', icon: HeartHandshake },
  { id: 'contact', label: 'Contact', icon: PhoneCall },
];

export function MobileBottomNav({ activeSection, onSelect }: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Quick section navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-[#FDFBF7]/90 backdrop-blur-md border-t border-[#C59B27]/35 shadow-[0_-4px_20px_rgba(42,27,30,0.08)]"
    >
      <div className="grid grid-cols-5 h-full max-w-lg mx-auto px-1">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSection === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelect(tab.id)}
              aria-current={isActive ? 'location' : undefined}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 px-1 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C59B27] ${
                isActive ? 'text-[#6B1D2F]' : 'text-[#5A4347] hover:text-[#6B1D2F]'
              }`}
            >
              <Icon
                className={`w-[19px] h-[19px] transition-transform ${
                  isActive ? 'scale-110 text-[#6B1D2F]' : 'text-[#7A6367]'
                }`}
                strokeWidth={isActive ? 2.25 : 1.75}
              />
              <span
                className={`text-[10.5px] leading-none whitespace-nowrap ${
                  isActive ? 'font-semibold text-[#6B1D2F]' : 'font-medium'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

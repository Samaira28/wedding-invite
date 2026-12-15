import { useEffect, useState } from 'react';
import { COUPLE_INFO } from '../data/weddingData';
import { FloralDivider, GaneshaEmblem } from './WeddingArtwork';

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isReached: boolean;
}

function calculateTimeRemaining(): TimeRemaining {
  const target = new Date(COUPLE_INFO.weddingTimestampIst).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isReached: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isReached: false };
}

export function HeroBlessingsCard() {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>(() => calculateTimeRemaining());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(calculateTimeRemaining());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const units = [
    { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="blessings"
      aria-labelledby="invite-heading"
      className="relative bg-[#FDFBF7] border border-[#C59B27]/30 rounded-2xl p-6 sm:p-10 shadow-[0_8px_32px_rgba(107,29,47,0.05)]"
    >
      {/* Subtle corner ornaments */}
      <span className="pointer-events-none absolute top-3 left-3 w-5 h-5 border-t border-l border-[#C59B27]/55 rounded-tl-md" />
      <span className="pointer-events-none absolute top-3 right-3 w-5 h-5 border-t border-r border-[#C59B27]/55 rounded-tr-md" />
      <span className="pointer-events-none absolute bottom-3 left-3 w-5 h-5 border-b border-l border-[#C59B27]/55 rounded-bl-md" />
      <span className="pointer-events-none absolute bottom-3 right-3 w-5 h-5 border-b border-r border-[#C59B27]/55 rounded-br-md" />

      <div className="flex flex-col items-center text-center max-w-xl mx-auto">
        <GaneshaEmblem className="w-16 h-16 mb-3" />

        <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6B1D2F]">
          Shubh Vivah · Mandla &amp; Pune
        </p>

        <h1
          id="invite-heading"
          className="font-serif text-2xl sm:text-3xl font-semibold text-[#2A1B1E] mt-2 leading-snug"
        >
          Wedding Invitation
        </h1>

        <p className="mt-3 text-sm sm:text-base text-[#4B363A] leading-relaxed">
          {COUPLE_INFO.blessingHeader}
        </p>

        <FloralDivider className="w-full max-w-xs my-7" />

        {/* Couple & Parents */}
        <div className="w-full space-y-5">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#6B1D2F] tracking-tight">
              {COUPLE_INFO.groom}
            </h2>
            <p className="mt-1.5 text-sm text-[#4B363A]">{COUPLE_INFO.groomParents}</p>
          </div>

          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-[#C59B27]/50" />
            <span className="font-serif italic text-lg text-[#9A7214]">Weds</span>
            <span className="h-px w-12 bg-[#C59B27]/50" />
          </div>

          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#6B1D2F] tracking-tight">
              {COUPLE_INFO.bride}
            </h2>
            <p className="mt-1.5 text-sm text-[#4B363A]">{COUPLE_INFO.brideParents}</p>
          </div>
        </div>

        <FloralDivider className="w-full max-w-xs my-7" />

        {/* Live Countdown Timer to Feb 10, 2027 12:00 PM IST */}
        <div className="w-full bg-[#F5EFE6] border border-[#C59B27]/30 rounded-xl p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-[#6B1D2F] font-medium mb-4">
            <span>Countdown to the Auspicious Day</span>
            <span aria-hidden="true">·</span>
            <span>Feb 10, 2027 · 12:00 PM IST</span>
          </div>

          {timeLeft.isReached ? (
            <p className="font-serif text-xl text-[#6B1D2F] font-semibold">
              The celebrations are underway!
            </p>
          ) : (
            <div className="grid grid-cols-4 gap-2 sm:gap-4" aria-live="off">
              {units.map((unit) => (
                <div
                  key={unit.label}
                  className="bg-[#FDFBF7] border border-[#C59B27]/25 rounded-lg py-3 px-1 sm:px-3 flex flex-col items-center"
                >
                  <span className="font-serif text-2xl sm:text-3xl font-semibold text-[#6B1D2F] tabular-nums leading-none">
                    {unit.value}
                  </span>
                  <span className="mt-1.5 text-[11px] sm:text-xs font-medium text-[#5A4347]">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

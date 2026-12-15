import { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { VENUES, VenueInfo } from '../data/weddingData';

function VenueMapPreview({ venue }: { venue: VenueInfo }) {
  const isMandla = venue.id === 'kothrud';

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-[#C59B27]/30 bg-[#EFE6D8]">
      <svg
        viewBox="0 0 420 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-cover"
        role="img"
        aria-label={`Map preview of ${venue.name}`}
      >
        <rect width="420" height="180" fill="#F5EFE6" />
        {/* Subtle grid */}
        <g stroke="#C59B27" strokeOpacity="0.14" strokeWidth="1">
          <line x1="0" y1="45" x2="420" y2="45" />
          <line x1="0" y1="90" x2="420" y2="90" />
          <line x1="0" y1="135" x2="420" y2="135" />
          <line x1="84" y1="0" x2="84" y2="180" />
          <line x1="168" y1="0" x2="168" y2="180" />
          <line x1="252" y1="0" x2="252" y2="180" />
          <line x1="336" y1="0" x2="336" y2="180" />
        </g>

        {/* Green lawns / garden foliage */}
        <path
          d={isMandla ? 'M15 20C55 15 95 35 110 68C68 82 28 65 15 20Z' : 'M300 22C345 14 395 30 408 75C368 88 320 68 300 22Z'}
          fill="#D4DFC7"
          opacity="0.7"
        />

        {/* River / Lake ribbon */}
        <path
          d={isMandla ? 'M-10 150C95 135 220 162 430 125' : 'M-10 38C125 56 260 20 430 45'}
          stroke="#BBD3DC"
          strokeWidth="12"
          strokeLinecap="round"
          opacity="0.75"
        />

        {/* Arterial Roads */}
        <path
          d={isMandla ? 'M0 98L165 82L295 88L420 68' : 'M0 116L180 105L310 86L420 96'}
          stroke="#FDFBF7"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d={isMandla ? 'M198 0L210 85L228 180' : 'M195 0L212 96L190 180'}
          stroke="#FDFBF7"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d={isMandla ? 'M0 98L165 82L295 88L420 68' : 'M0 116L180 105L310 86L420 96'}
          stroke="#C59B27"
          strokeOpacity="0.4"
          strokeWidth="1.2"
          strokeDasharray="5 5"
        />

        {/* Road & Coordinate Labels */}
        <text x="24" y={isMandla ? '86' : '106'} fill="#6B1D2F" fontSize="9.5" fontWeight="600" opacity="0.75">
          {isMandla ? 'Mandla Road · Narmada Belt' : 'Tathawade · Old Mumbai-Pune Hwy'}
        </text>
        <text x="292" y="152" fill="#5A4347" fontSize="9" fontWeight="500" opacity="0.75">
          {venue.coordinates}
        </text>

        {/* Venue Pin */}
        <circle cx="210" cy="86" r="24" fill="#6B1D2F" fillOpacity="0.12" />
        <circle cx="210" cy="86" r="13" fill="#6B1D2F" fillOpacity="0.22" />
        <path
          d="M210 54C198.95 54 190 62.95 190 74C190 88.5 210 108 210 108C210 108 230 88.5 230 74C230 62.95 221.05 54 210 54Z"
          fill="#6B1D2F"
          stroke="#FDFBF7"
          strokeWidth="2"
        />
        <circle cx="210" cy="73" r="5" fill="#E5C76B" />
      </svg>

      {/* Bottom Scrim Caption */}
      <div className="absolute inset-x-0 bottom-0 px-3.5 py-2 bg-gradient-to-t from-[#2A1B1E]/75 via-[#2A1B1E]/40 to-transparent flex items-center justify-between text-[11px] text-[#FDFBF7]">
        <span className="font-medium truncate">{venue.landmark}</span>
        <span className="shrink-0 ml-2 font-medium text-[#E5C76B]">
          {isMandla ? 'Mandla, MP' : 'Pune, MH'}
        </span>
      </div>
    </div>
  );
}

export function VenuesCard() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (venue: VenueInfo) => {
    const copyPayload = `${venue.name}, ${venue.address} (${venue.mapsUrl})`;
    try {
      await navigator.clipboard.writeText(copyPayload);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = copyPayload;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(venue.id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === venue.id ? null : prev));
    }, 2400);
  };

  return (
    <section
      id="venues"
      aria-labelledby="venues-heading"
      className="bg-[#FDFBF7] border border-[#C59B27]/30 rounded-2xl p-6 sm:p-8 shadow-[0_8px_32px_rgba(107,29,47,0.05)]"
    >
      <div>
        <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7214]">
          Celebration Locations
        </p>
        <h2 id="venues-heading" className="font-serif text-2xl sm:text-3xl font-semibold text-[#2A1B1E] mt-1">
          Venues &amp; Directions
        </h2>
        <p className="mt-1.5 text-sm text-[#4B363A]">
          Wedding rituals in Mandla, Madhya Pradesh followed by our grand reception in Pune.
        </p>
      </div>

      {copiedId && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#6B1D2F] text-[#FDFBF7] border border-[#C59B27] shadow-lg text-sm font-medium"
        >
          <Check className="w-4 h-4 text-[#E5C76B]" />
          <span>Copied venue &amp; map link!</span>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-6">
        {VENUES.map((venue) => {
          const isCopied = copiedId === venue.id;
          return (
            <article
              key={venue.id}
              className="rounded-xl border border-[#C59B27]/30 bg-[#F5EFE6]/60 p-5 sm:p-6 flex flex-col gap-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B1D2F] font-medium">
                    <span>{venue.title}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#9A7214]">{venue.datesLabel}</span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#2A1B1E] mt-1">
                    {venue.name}
                  </h3>
                </div>
              </div>

              <VenueMapPreview venue={venue} />

              <div className="space-y-1.5">
                <div className="flex items-start gap-2 text-sm text-[#2A1B1E] font-medium">
                  <MapPin className="w-4 h-4 text-[#6B1D2F] shrink-0 mt-0.5" />
                  <span>{venue.address}</span>
                </div>
                <p className="text-xs text-[#5A4347] pl-6">{venue.eventsCovered}</p>
                <a
                  href={venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 pl-6 text-xs font-medium text-[#6B1D2F] underline decoration-[#C59B27]/60 underline-offset-2 hover:text-[#4A101D] break-all"
                >
                  <span>{venue.mapsUrl}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#6B1D2F] text-[#FDFBF7] text-xs sm:text-sm font-medium hover:bg-[#4A101D] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
                >
                  <Navigation className="w-4 h-4 text-[#E5C76B]" />
                  <span>Open in Google Maps</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(venue)}
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#C59B27]/45 bg-[#FDFBF7] text-[#6B1D2F] text-xs sm:text-sm font-medium hover:bg-[#F5EFE6] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C59B27]"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-4 h-4 text-[#15803D]" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#9A7214]" />
                      <span>Copy Location</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

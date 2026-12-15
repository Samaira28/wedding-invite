import { INITIAL_BLESSINGS } from '../data/weddingData';

export function RsvpBlessingsCard() {
  return (
    <section
      id="wishes"
      aria-labelledby="blessings-wall-heading"
      className="bg-[#FDFBF7] border border-[#C59B27]/30 rounded-2xl p-6 sm:p-8 shadow-[0_8px_32px_rgba(107,29,47,0.05)]"
    >
      <div>
        <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7214]">
          Heartfelt Wishes
        </p>
        <h2
          id="blessings-wall-heading"
          className="font-serif text-2xl sm:text-3xl font-semibold text-[#2A1B1E] mt-1"
        >
          Wall of Blessings
        </h2>
        <p className="mt-1.5 text-sm text-[#4B363A]">
          Warm notes and love from our family for Rahul &amp; Samaira.
        </p>
      </div>

      {/* Family Blessings Grid */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {INITIAL_BLESSINGS.map((entry) => (
          <article
            key={entry.id}
            className="rounded-xl border border-[#C59B27]/30 bg-[#F5EFE6]/65 p-4 flex flex-col justify-between"
          >
            <p className="font-serif italic text-sm text-[#2A1B1E] leading-relaxed">
              “{entry.message}”
            </p>
            <div className="mt-3 pt-2.5 border-t border-[#C59B27]/20 flex flex-wrap items-center gap-1.5 text-xs">
              <span className="font-semibold text-[#6B1D2F]">{entry.name}</span>
              <span aria-hidden="true" className="text-[#C59B27]">·</span>
              <span className="text-[#5A4347]">{entry.timestamp}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

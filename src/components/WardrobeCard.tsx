import { WARDROBE_GUIDE, WardrobeItem } from '../data/weddingData';
import { WardrobeOutfitSvg } from './WeddingArtwork';

function WardrobeItemCard({ item }: { item: WardrobeItem }) {
  const hasSwatches = item.swatches.length > 0;

  return (
    <article className="rounded-xl border border-[#C59B27]/30 bg-[#F5EFE6]/70 p-5 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#9A7214]">{item.theme}</p>
            <h3 className="font-serif text-xl font-semibold text-[#2A1B1E] mt-0.5">
              {item.event}
            </h3>
          </div>
          <WardrobeOutfitSvg type={item.silhouetteType} />
        </div>

        <p className="mt-3 text-sm text-[#4B363A] leading-relaxed">{item.attireSummary}</p>

        {/* Color Swatches — only rendered for Haldi & Carnival */}
        {hasSwatches ? (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {item.swatches.map((swatch) => (
              <div
                key={swatch.name}
                className="inline-flex items-center gap-2 pr-2.5 pl-1.5 py-1 rounded-lg border border-[#C59B27]/25"
                style={{ backgroundColor: swatch.bgTint }}
              >
                <span
                  className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                  style={{ backgroundColor: swatch.hex }}
                  aria-hidden="true"
                />
                <span className="text-xs font-medium text-[#2A1B1E] whitespace-nowrap">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-xs text-[#5A4347] leading-relaxed">
            {item.forHim} · {item.forHer}
          </p>
        )}
      </div>
    </article>
  );
}

export function WardrobeCard() {
  return (
    <section
      id="wardrobe"
      aria-labelledby="wardrobe-heading"
      className="bg-[#FDFBF7] border border-[#C59B27]/30 rounded-2xl p-6 sm:p-8 shadow-[0_8px_32px_rgba(107,29,47,0.05)]"
    >
      <div>
        <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7214]">
          Dress Code &amp; Attire
        </p>
        <h2 id="wardrobe-heading" className="font-serif text-2xl sm:text-3xl font-semibold text-[#2A1B1E] mt-1">
          Wardrobe Guide
        </h2>
        <p className="mt-1.5 text-sm text-[#4B363A]">
          Color palette for Haldi &amp; Carnival, and curated outfit types for every celebration.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {WARDROBE_GUIDE.map((item) => (
          <WardrobeItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

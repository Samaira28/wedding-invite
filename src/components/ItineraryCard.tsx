import React, { useState } from 'react';
import { CalendarPlus, ChevronLeft, ChevronRight, Clock, ExternalLink, MapPin } from 'lucide-react';
import { DAY_TABS, WEDDING_EVENTS } from '../data/weddingData';
import { buildGoogleCalendarUrl } from '../utils/calendar';

export function ItineraryCard() {
  const [activeDay, setActiveDay] = useState<'day1' | 'day2' | 'reception'>('day1');
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const activeDayIndex = DAY_TABS.findIndex((d) => d.key === activeDay);
  const currentDayMeta = DAY_TABS[activeDayIndex];
  const filteredEvents = WEDDING_EVENTS.filter((ev) => ev.dayKey === activeDay);

  const stepDay = (direction: -1 | 1) => {
    const nextIdx = (activeDayIndex + direction + DAY_TABS.length) % DAY_TABS.length;
    setActiveDay(DAY_TABS[nextIdx].key);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 48) {
      stepDay(delta < 0 ? 1 : -1);
    }
    setTouchStartX(null);
  };

  return (
    <section
      id="events"
      aria-labelledby="itinerary-heading"
      className="bg-[#FDFBF7] border border-[#C59B27]/30 rounded-2xl px-4 py-6 sm:p-8 shadow-[0_8px_32px_rgba(107,29,47,0.05)]"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#9A7214]">
            Celebration Schedule
          </p>
          <h2 id="itinerary-heading" className="font-serif text-2xl sm:text-3xl font-semibold text-[#2A1B1E] mt-1">
            Wedding Itinerary
          </h2>
        </div>

        {/* Quick day step controls */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => stepDay(-1)}
            aria-label="Previous celebration day"
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg border border-[#C59B27]/35 bg-[#F5EFE6] text-[#6B1D2F] hover:bg-[#6B1D2F] hover:text-[#FDFBF7] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C59B27]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => stepDay(1)}
            aria-label="Next celebration day"
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg border border-[#C59B27]/35 bg-[#F5EFE6] text-[#6B1D2F] hover:bg-[#6B1D2F] hover:text-[#FDFBF7] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C59B27]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Date Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter events by celebration date"
        className="mt-6 flex w-full items-center gap-0.5 sm:gap-1 p-1 bg-[#F5EFE6] border border-[#C59B27]/25 rounded-xl"
      >
        {DAY_TABS.map((tab) => {
          const isActive = tab.key === activeDay;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveDay(tab.key)}
              className={`grow min-h-[44px] px-1.5 sm:px-3.5 py-2 rounded-lg text-[11px] sm:text-sm font-medium text-center transition-all duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#C59B27] ${
                isActive
                  ? 'bg-[#6B1D2F] text-[#FDFBF7] shadow-sm'
                  : 'text-[#4B363A] hover:text-[#6B1D2F] hover:bg-[#FDFBF7]/60'
              }`}
            >
              {tab.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Selected Day Header */}
      <div className="mt-6 pb-3 border-b border-[#C59B27]/25 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-serif text-lg sm:text-xl font-medium text-[#6B1D2F]">
          {currentDayMeta.fullDate}
        </h3>
        <span className="text-xs text-[#5A4347]">
          {filteredEvents.length} {filteredEvents.length === 1 ? 'Ceremony' : 'Ceremonies'}
        </span>
      </div>

      {/* Event Cards */}
      <div className="mt-5 space-y-4">
        {filteredEvents.map((event) => (
          <article
            key={event.id}
            className="bg-[#F5EFE6]/70 border border-[#C59B27]/25 rounded-xl p-5 transition-colors hover:border-[#C59B27]/60"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div>
                <h4 className="font-serif text-xl font-semibold text-[#2A1B1E]">{event.title}</h4>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#6B1D2F] font-medium">
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-[#9A7214]" />
                    {event.timeDisplay}
                  </span>
                  <span aria-hidden="true" className="text-[#C59B27]">·</span>
                  <span className="text-[#4B363A] font-normal">{event.attireHint}</span>
                </div>
              </div>
            </div>

            <p className="mt-3 text-sm text-[#4B363A] leading-relaxed">{event.description}</p>

            <div className="mt-3 flex items-start gap-2 text-xs text-[#5A4347]">
              <MapPin className="w-3.5 h-3.5 text-[#6B1D2F] shrink-0 mt-0.5" />
              <span>{event.venueAddress}</span>
            </div>

            {/* Direct Add to Google Calendar CTA */}
            <div className="mt-4 pt-4 border-t border-[#C59B27]/20 flex items-center">
              <a
                href={buildGoogleCalendarUrl(event)}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#6B1D2F] text-[#FDFBF7] text-xs sm:text-sm font-medium hover:bg-[#4A101D] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
              >
                <CalendarPlus className="w-4 h-4 text-[#E5C76B]" />
                <span>Add to Google Calendar</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#E5C76B]/90" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

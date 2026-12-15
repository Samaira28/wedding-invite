import { WeddingEvent } from '../data/weddingData';

export function buildGoogleCalendarUrl(event: WeddingEvent): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Rahul & Samaira — ${event.title}`,
    dates: `${event.startIso}/${event.endIso}`,
    ctz: 'Asia/Kolkata',
    details: `${event.description} Dress Code: ${event.attireHint}.`,
    location: event.venueAddress,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

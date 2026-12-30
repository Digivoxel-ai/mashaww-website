// Reusable upcoming events data source for /events, navigation status dot,
// homepage discovery link, and About page preview.
//
// Only include confirmed details backed by approved promotional artwork or
// explicit user confirmation. Do not fabricate times, prices, availability, or
// organizer roles.
//
// Supported statuses:
//   "upcoming" | "tickets-available" | "coming-soon" | "sold-out" |
//   "live-now" | "postponed" | "cancelled" | "completed"

export const EVENT_STATUS_LABELS = {
  upcoming: "Upcoming",
  "tickets-available": "Tickets available",
  "coming-soon": "Coming soon",
  "sold-out": "Sold out",
  "live-now": "Live now",
  postponed: "Postponed",
  cancelled: "Cancelled",
  completed: "Completed",
};

export const UPCOMING_EVENTS = [
  {
    id: "shreya-ghoshal-vizag-2027",
    artist: "Shreya Ghoshal",
    tour: "The Unstoppable India Tour",
    title: "Shreya Ghoshal Live in Vizag",
    startDate: "2027-01-23",
    endDate: null,
    timezone: "Asia/Kolkata",
    displayDate: "23 January 2027",
    day: "23",
    monthYear: "JAN 2027",
    city: "Visakhapatnam",
    venue: "Indira Priya Darshini Stadium",
    poster: {
      src: "/assets/images/about-events/shreya-ghoshal-vizag.webp",
      width: 701,
      height: 880,
      alt: "Official poster for Shreya Ghoshal’s The Unstoppable India Tour at Indira Priya Darshini Stadium, Visakhapatnam, on 23 January 2027",
    },
    status: "tickets-available",
    bookingUrl:
      "https://www.district.in/events/shreya-ghoshal-the-unstoppable-india-tour-vizag-buy-tickets",
    bookingProvider: "District",
    organizer: "BAE / Before Anyone Else",
    // Add only after the founder or organizer confirms the exact wording.
    masshawRole: null,
    featured: true,
    officialSourceUrl: "https://www.shreyaghoshal.com/",
  },
  {
    id: "shreya-ghoshal-hyderabad-2027",
    artist: "Shreya Ghoshal",
    tour: "The Unstoppable India Tour",
    title: "Shreya Ghoshal Live in Hyderabad",
    startDate: "2027-02-20",
    endDate: null,
    timezone: "Asia/Kolkata",
    displayDate: "20 February 2027",
    day: "20",
    monthYear: "FEB 2027",
    city: "Hyderabad",
    venue: "Gachibowli Stadium",
    poster: {
      src: "/assets/images/about-events/shreya-ghoshal-hyderabad-1122.webp",
      srcSet:
        "/assets/images/about-events/shreya-ghoshal-hyderabad-720.webp 720w, /assets/images/about-events/shreya-ghoshal-hyderabad-1122.webp 1122w, /assets/images/about-events/shreya-ghoshal-hyderabad.webp 2048w",
      width: 1122,
      height: 1402,
      alt: "Official poster for Shreya Ghoshal’s The Unstoppable India Tour at Gachibowli Stadium, Hyderabad, on 20 February 2027",
    },
    status: "tickets-available",
    bookingUrl:
      "https://www.district.in/events/shreya-ghoshal-the-unstoppable-india-tour-hyderabad-buy-tickets",
    bookingProvider: "District",
    organizer: "BAE / Before Anyone Else",
    // Add only after the founder or organizer confirms the exact wording.
    masshawRole: null,
    featured: false,
    officialSourceUrl: "https://www.shreyaghoshal.com/",
  },
  {
    id: "femina-miss-india-telangana-2027-state-finale",
    artist: "Femina Miss India Telangana",
    tour: null,
    title: "Femina Miss India Telangana 2027: State Finale",
    startDate: null,
    // Announced only as "January 2027"; this just retires the listing after that month.
    endDate: "2027-01-31",
    timezone: "Asia/Kolkata",
    displayDate: "January 2027",
    day: "JAN",
    monthYear: "2027",
    city: "Telangana",
    venue: null,
    // Archive artwork only (completed Mega Auditions), not the official State Finale poster.
    poster: {
      src: "/assets/images/femina-miss-india-telangana-2027.jpg",
      srcSet: "/assets/images/femina-miss-india-telangana-2027.jpg 1122w",
      width: 1122,
      height: 1402,
      alt: "Previous Mega Auditions artwork for Femina Miss India Telangana 2027 featuring MASSHAW LIVE as Mega Audition Gifting Partner (not the official State Finale poster)",
      caption: "Previous Mega Auditions artwork",
    },
    status: "coming-soon",
    bookingUrl: null,
    bookingProvider: null,
    organizer: "Femina Miss India Telangana",
    masshawRole: null,
    // Past credit only. It does not describe a role in the State Finale.
    pastCredit: "MASSHAW LIVE was Mega Auditions Gifting Partner (20 December 2026)",
    featured: false,
    officialSourceUrl: "https://www.feminamissindiatelangana.com/",
  },
];

function parseEventEndMs(ev) {
  const raw = ev.endDate || ev.startDate;
  if (!raw) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    return Date.parse(`${raw}T23:59:59+05:30`);
  }
  const ms = Date.parse(raw);
  return Number.isFinite(ms) ? ms : null;
}

function parseEventStartMs(ev) {
  if (!ev.startDate) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(ev.startDate)) {
    return Date.parse(`${ev.startDate}T00:00:00+05:30`);
  }
  const ms = Date.parse(ev.startDate);
  return Number.isFinite(ms) ? ms : null;
}

export function getEventStatus(ev, now = Date.now()) {
  if (ev.status === "cancelled" || ev.status === "postponed" || ev.status === "completed") {
    return ev.status;
  }
  const start = parseEventStartMs(ev);
  const end = parseEventEndMs(ev);
  if (end !== null && now > end) return "completed";
  if (ev.status === "live-now") return "live-now";
  if (
    start !== null &&
    end !== null &&
    ev.startDate?.includes("T") &&
    ev.endDate?.includes("T") &&
    now >= start &&
    now <= end
  ) {
    return "live-now";
  }
  return ev.status || "upcoming";
}

export function getActiveEvents(now = Date.now(), source = UPCOMING_EVENTS) {
  return source
    .map((ev) => ({ ...ev, computedStatus: getEventStatus(ev, now) }))
    .filter((ev) => ev.computedStatus !== "completed" && ev.computedStatus !== "cancelled")
    .sort((a, b) => {
      const sa = parseEventStartMs(a);
      const sb = parseEventStartMs(b);
      if (sa === null && sb === null) return 0;
      if (sa === null) return 1;
      if (sb === null) return -1;
      return sa - sb;
    });
}

export function hasActiveUpcomingEvents(now = Date.now(), source = UPCOMING_EVENTS) {
  return getActiveEvents(now, source).length > 0;
}

export function hasLiveNowEvent(now = Date.now(), source = UPCOMING_EVENTS) {
  return getActiveEvents(now, source).some((ev) => ev.computedStatus === "live-now");
}

export function getFeaturedEvent(now = Date.now(), source = UPCOMING_EVENTS) {
  const active = getActiveEvents(now, source);
  const dated = active.filter((ev) => ev.startDate);
  return (
    dated.find((ev) => ev.featured) ||
    dated[0] ||
    active.find((ev) => ev.featured) ||
    active[0] ||
    null
  );
}

export function getTourGroups(now = Date.now(), source = UPCOMING_EVENTS) {
  const active = getActiveEvents(now, source);
  const dated = active.filter((ev) => ev.startDate);
  const undated = active.filter((ev) => !ev.startDate);

  const groups = [];
  const byKey = new Map();
  for (const ev of dated) {
    const key = ev.tour ? `${ev.artist}::${ev.tour}` : ev.id;
    let group = byKey.get(key);
    if (!group) {
      group = {
        key,
        artist: ev.artist,
        tour: ev.tour,
        events: [],
      };
      byKey.set(key, group);
      groups.push(group);
    }
    group.events.push(ev);
  }
  return { tourGroups: groups, announced: undated };
}

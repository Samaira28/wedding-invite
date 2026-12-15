export interface WeddingEvent {
  id: string;
  dayKey: 'day1' | 'day2' | 'reception';
  dayLabel: string;
  dateFull: string;
  title: string;
  timeDisplay: string;
  description: string;
  venueName: string;
  venueAddress: string;
  startIso: string; // Local IST formatted for ICS / Google Calendar
  endIso: string;
  attireHint: string;
}

export interface VenueInfo {
  id: 'kothrud' | 'dhayari';
  title: string;
  datesLabel: string;
  name: string;
  address: string;
  landmark: string;
  coordinates: string;
  mapsUrl: string;
  eventsCovered: string;
}

export interface WardrobeItem {
  id: string;
  event: string;
  theme: string;
  attireSummary: string;
  inspirationNote: string;
  forHim: string;
  forHer: string;
  swatches: { name: string; hex: string; bgTint: string }[];
  silhouetteType: 'haldi' | 'sangeet' | 'tilak' | 'baarat';
}

export interface BlessingEntry {
  id: string;
  name: string;
  relation?: string;
  attending: 'joyfully' | 'regretfully';
  guests: string;
  events: 'kothrud' | 'dhayari' | 'both';
  message: string;
  timestamp: string;
}

export const COUPLE_INFO = {
  groom: 'Rahul',
  groomParents: 'Son of Shri. Shailesh Sharma & Smt. Sita Sharma',
  bride: 'Samaira',
  brideParents: 'Daughter of Shri. Sunil Baronia & Smt. Vineeta Baronia',
  blessingHeader:
    "Under Lord Ganesha's grace, our family warmly invites you to celebrate the beginning of forever",
  tagline: 'Join us as two paths merge into one, bound by love, grace, and timeless tradition',
  mainDateDisplay: '10 February, 2027',
  weddingTimestampIst: '2027-02-10T12:00:00+05:30',
};

export const DAY_TABS = [
  { key: 'day1' as const, shortLabel: 'Day 1 · Feb 9', fullDate: 'Tuesday, 9th February, 2027' },
  { key: 'day2' as const, shortLabel: 'Day 2 · Feb 10', fullDate: 'Wednesday, 10th February, 2027' },
  { key: 'reception' as const, shortLabel: 'Reception · Feb 14', fullDate: 'Sunday, 14th February, 2027' },
];

export const WEDDING_EVENTS: WeddingEvent[] = [
  {
    id: 'haldi-mehndi',
    dayKey: 'day1',
    dayLabel: 'Day 1',
    dateFull: 'Tuesday, 9th February, 2027',
    title: 'Haldi & Mehndi',
    timeDisplay: '12:00 PM',
    description:
      'An afternoon of turmeric blessings, intricate henna artistry, folk melodies, and sunlit festive cheer.',
    venueName: 'Dadi Ki Bagiya',
    venueAddress: 'Dadi Ki Bagiya, Mandla, Madhya Pradesh',
    startIso: '20270209T120000',
    endIso: '20270209T160000',
    attireHint: 'Lavender, Pastel Pink & Sky Blue',
  },
  {
    id: 'sangeet-engagement',
    dayKey: 'day1',
    dayLabel: 'Day 1',
    dateFull: 'Tuesday, 9th February, 2027',
    title: 'Sangeet & Engagement',
    timeDisplay: '08:00 PM',
    description:
      'An evening of ring exchange, choreographed family performances, music, and celebratory toasts.',
    venueName: 'Dadi Ki Bagiya',
    venueAddress: 'Dadi Ki Bagiya, Mandla, Madhya Pradesh',
    startIso: '20270209T200000',
    endIso: '20270209T233000',
    attireHint: 'Western & Cocktail Glam',
  },
  {
    id: 'tilak-lagun',
    dayKey: 'day2',
    dayLabel: 'Day 2',
    dateFull: 'Wednesday, 10th February, 2027',
    title: 'Tilak & Lagun',
    timeDisplay: '12:00 PM',
    description:
      'Sacred afternoon rituals uniting both families with traditional Vedic chants, auspicious tilak, and blessings.',
    venueName: 'Dadi Ki Bagiya',
    venueAddress: 'Dadi Ki Bagiya, Mandla, Madhya Pradesh',
    startIso: '20270210T120000',
    endIso: '20270210T153000',
    attireHint: 'Traditional Ethnic Kurtas & Suits',
  },
  {
    id: 'baarat-wedding',
    dayKey: 'day2',
    dayLabel: 'Day 2',
    dateFull: 'Wednesday, 10th February, 2027',
    title: 'Baarat & Wedding Reception',
    timeDisplay: '07:00 PM',
    description:
      'A joyous royal procession followed by Varmala, sacred Pheras under the mandap, and celebratory wedding feast.',
    venueName: 'Dadi Ki Bagiya',
    venueAddress: 'Dadi Ki Bagiya, Mandla, Madhya Pradesh',
    startIso: '20270210T190000',
    endIso: '20270210T235900',
    attireHint: 'Royal Traditional & Indo-Western',
  },
  {
    id: 'grand-reception',
    dayKey: 'reception',
    dayLabel: 'Reception',
    dateFull: 'Sunday, 14th February, 2027',
    title: 'Grand Dinner & Reception',
    timeDisplay: '6:00 PM – 10:00 PM',
    description:
      'Join our family for a warm Valentine’s evening of heartfelt blessings, music, and a grand dinner.',
    venueName: 'Trinity Royale Estate and Lawn',
    venueAddress: 'Trinity Royale Estate and Lawn, Beh. JSPM College, Tathawade, Pimpri-Chinchwad, Pune',
    startIso: '20270214T180000',
    endIso: '20270214T220000',
    attireHint: 'Royal Traditional & Indo-Western',
  },
];

export const VENUES: VenueInfo[] = [
  {
    id: 'kothrud',
    title: 'Wedding Ceremonies Venue',
    datesLabel: 'Feb 9 & 10, 2027',
    name: 'Dadi Ki Bagiya, Mandla',
    address: 'Dadi Ki Bagiya, Mandla, Madhya Pradesh',
    landmark: 'Mandla Road · Madhya Pradesh',
    coordinates: '22.5985° N, 80.3714° E',
    mapsUrl: 'https://share.google/GsCAVX7rxqiIfAyFU',
    eventsCovered: 'Haldi & Mehndi · Sangeet · Tilak & Lagun · Baarat',
  },
  {
    id: 'dhayari',
    title: 'Wedding Reception Venue',
    datesLabel: 'Feb 14, 2027',
    name: 'Trinity Royale Estate and Lawn',
    address: 'Beh. JSPM College, Tathawade, Pimpri-Chinchwad, Pune',
    landmark: 'Behind JSPM College · Tathawade, Pune',
    coordinates: '18.6214° N, 73.7486° E',
    mapsUrl: 'https://share.google/reJEbWanCPmSJKtKR',
    eventsCovered: 'Grand Dinner & Reception (6:00 PM – 10:00 PM)',
  },
];

export const WARDROBE_GUIDE: WardrobeItem[] = [
  {
    id: 'wardrobe-haldi',
    event: 'Haldi & Mehndi',
    theme: 'Haldi & Carnival · Vibrant Festive Wear',
    attireSummary: 'Color Palette: Lavender, Pastel Pink & Sky Blue',
    inspirationNote:
      'Breezy pastel silhouettes that keep you comfortable for afternoon rituals, floral showers, and henna sessions.',
    forHim: 'Pastel Chikankari Kurta with Dhoti or Linen Pyjama',
    forHer: 'Floral Lehenga, Sharara, or Draped Saree in Pastel Hues',
    swatches: [
      { name: 'Lavender', hex: '#C8A2C8', bgTint: '#E6E6FA' },
      { name: 'Pastel Pink', hex: '#F4C2C2', bgTint: '#FADADD' },
      { name: 'Sky Blue', hex: '#87CEEB', bgTint: '#E0F2FE' },
    ],
    silhouetteType: 'haldi',
  },
  {
    id: 'wardrobe-sangeet',
    event: 'Sangeet & Engagement',
    theme: 'Western & Cocktail Glam',
    attireSummary: 'Suits, Gowns & Party Wear',
    inspirationNote:
      'Evening elegance built for dancing under the lights—structured tailoring, shimmering gowns, and statement accessories.',
    forHim: 'Tailored Tuxedo, Bandhgala Blazer, or Classic Suit',
    forHer: 'Flowing Evening Gown, Cocktail Dress, or Party Wear',
    swatches: [],
    silhouetteType: 'sangeet',
  },
  {
    id: 'wardrobe-tilak',
    event: 'Tilak & Lagun',
    theme: 'Traditional Ethnic',
    attireSummary: 'Festive Kurtas & Salwar Suits',
    inspirationNote:
      'Timeless Indian heritage wear in rich silk, chanderi, or cotton-silk blends for daytime family ceremonies.',
    forHim: 'Festive Kurta Set with Nehru Jacket or Waistcoat',
    forHer: 'Embroidered Salwar Suit, Anarkali, or Traditional Saree',
    swatches: [],
    silhouetteType: 'tilak',
  },
  {
    id: 'wardrobe-baarat',
    event: 'Baarat & Reception',
    theme: 'Royal Traditional & Indo-Western',
    attireSummary: 'Royal Heritage Couture & Indo-Western',
    inspirationNote:
      'Dress to celebrate in timeless grandeur—embroidered sherwanis, heirloom sarees, lehengas, and Indo-Western drapes.',
    forHim: 'Regal Sherwani, Achkan, or Indo-Western Jodhpuri',
    forHer: 'Traditional Lehenga, Banarasi Saree, or Indo-Western Gown',
    swatches: [],
    silhouetteType: 'baarat',
  },
];

export const FAMILY_TREE = [
  {
    role: 'Grandparents',
    members: ['Late Shri. Badriprasad Sharma & Late Smt. Sitadevi Sharma'],
  },
  {
    role: 'Parents',
    members: ['Shri. Shailesh Sharma & Smt. Sita Sharma'],
  },
  {
    role: 'Chacha & Chachi',
    members: ['Shri. Ishwarchandra Sharma & Smt. Babita Sharma', 'Shri. Brijesh Sharma'],
  },
  {
    role: 'Brother & Sister',
    members: [
      'Smt. Priya Vishwakarma (Younger Sister)',
      'Rohan Sharma',
      'Shreya Sharma',
    ],
  },
  {
    role: 'Little Blessing',
    members: ['Aanya Vishwakarma (3-Year-Old Niece)'],
  },
];

export const CONTACT_PEOPLE = [
  {
    id: 'contact-1',
    label: 'Sharma Family (Rohan)',
    phoneDisplay: '+91 9130943406',
    telHref: 'tel:+919130943406',
    whatsappHref: 'https://wa.me/919130943406?text=Namaste!%20Writing%20regarding%20Rahul%20%26%20Samaira%27s%20Wedding.',
  },
  {
    id: 'contact-2',
    label: 'Baronia Family (Yash)',
    phoneDisplay: '+91 9174655229',
    telHref: 'tel:+919174655229',
    whatsappHref: 'https://wa.me/919174655229?text=Namaste!%20Writing%20regarding%20Rahul%20%26%20Samaira%27s%20Wedding.',
  },
];

export const INITIAL_BLESSINGS: BlessingEntry[] = [
  {
    id: 'seed-aanya',
    name: 'Aanya Vishwakarma',
    attending: 'joyfully',
    guests: '1',
    events: 'both',
    message:
      'Yay! My Rahul Mamu is getting married! I am super excited to wear my sparkly lehenga, eat yummy mithai, and dance the most at Mamu & Samaira Mami’s wedding!',
    timestamp: '3-Year-Old Niece',
  },
  {
    id: 'seed-reva',
    name: 'Reva Baronia',
    attending: 'joyfully',
    guests: '1',
    events: 'both',
    message:
      'Giggles, tiny claps, and my sweetest baby smiles! Almost one year old and dressed in my cutest festive outfit, ready to cheer the loudest for my Samaira Bua & Rahul Phupha!',
    timestamp: '11-Month-Old Niece',
  },
];

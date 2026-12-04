export interface ServicePeekItem {
  key: string;
  name: string;
  value: string;
  summary: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  tag: string;
}

export interface ChapterItem {
  number: string;
  title: string;
  shortTitle: string;
  tag: string;
  description: string;
  image: string;
  alt: string;
  width: number;
  height: number;
}

export interface ReviewItem {
  author: string;
  occasion: string;
  venue: string;
  quote: string;
}

export interface VenueItem {
  name: string;
  area: string;
}

export interface PosterCategoryItem {
  title: string;
  tag: string;
  href: string;
  image: string;
  alt: string;
  width: number;
  height: number;
}

export interface ShowcaseTile {
  src: string;
  alt: string;
  caption: string;
  category: string;
  width: number;
  height: number;
}

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const assetUrl = (path: string) => {
  const clean = path.replace(/^\/+/, '');
  return basePath ? `${basePath}/${clean}` : `/${clean}`;
};

export const site = {
  brandFull: 'M.C. Photography & Video',
  brandShort: 'M.C. Photography',
  monogram: 'MC',
  legalName: 'Mario Castro Photography & Video LLC',
  founder: 'Mario Castro',
  foundedYear: '2016',
  url: 'https://mcphotographyny.com',
  phoneDisplay: '+1 (646) 403-6906',
  phoneHref: 'tel:+16464036906',
  whatsappHref: 'https://api.whatsapp.com/send?phone=16464036906',
  areaLabel: 'Flushing & College Point, Queens, NY',
  areaShort: 'QUEENS, NY · EN / ES',
  areaMapHref: 'https://www.openstreetmap.org/search?query=Flushing%2C%20Queens%2C%20New%20York',
  instagramHref: 'https://www.instagram.com/MCPHOTOGRAPHYNY',
  facebookHref: 'https://www.facebook.com/MCPHOTOGRAPHYNY',
  youtubeHref: 'https://www.youtube.com/channel/UC9Io_e33FQpOaXqCYW-aU2Q',
  languagesLine: 'Consultations in English and Spanish (Se habla español.).',
  ratingScore: '5.0',
  ratingCount: '512',
} as const;

export const navLinks = [
  { label: 'Work', href: '#showcase', hasMenu: true },
  { label: 'Departments', href: '#departments' },
  { label: 'Explorer', href: '#explorer' },
  { label: 'Process', href: '#process' },
  { label: 'Studio & Venues', href: '#studio' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#booking' },
] as const;

export const navMenuCards = [
  {
    href: '#studio',
    title: 'Queens studio',
    description: 'Mario Castro leads photo, video, DJ, SFX, and fleet teams since 2016.',
    image: 'images/client/wedding-03-nav.webp',
    alt: 'Couple photographed beneath a waterfront gazebo over Long Island Sound',
  },
  {
    href: '#explorer',
    title: 'Weddings & quinceañeras',
    description: 'Ceremonies, estate portraits, court entrances, and evening galas.',
    image: 'images/client/quince-06-nav.webp',
    alt: 'Quinceañera portrait on a marble ballroom staircase under chandelier lighting',
  },
  {
    href: '#departments',
    title: 'Music & indoor SFX',
    description: 'Bilingual DJs, M.C. Music Records tracks, monograms, and cold sparklers.',
    image: 'images/client/quince-03-nav.webp',
    alt: 'Quinceañera portrait seated on an emerald velvet salon sofa',
  },
  {
    href: '#venues',
    title: 'New York venues',
    description: 'Eighteen banquet halls across NYC boroughs, Long Island, and Westchester.',
    image: 'images/client/wedding-05-nav.webp',
    alt: 'Couple embracing under a white rose ceremony arch',
  },
] as const;

export const heroData = {
  eyebrow: 'QUEENS STUDIO · EST. 2016 · EN / ES',
  title: 'NYC WEDDINGS & QUINCEAÑERAS',
  lead: 'Photography, 4K cinema, bilingual DJs, cold sparklers, clouds, 360 booths, and stretch limousines run from one Queens studio since 2016 — rated 5.0 across 512 reviews.',
  primaryCta: 'Request a date',
  secondaryCta: 'See services',
  imageDesktop: 'images/client/hero-wedding.webp',
  imagePhone: 'images/client/hero-wedding-sm.webp',
  alt: 'Bride and groom photographed together outdoors in New York for M.C. Photography & Video',
  width: 1500,
  height: 1071,
} as const;

export const heroMarqueeColA = [
  {
    src: 'images/client/hero-wedding.webp',
    alt: 'Bride and groom photographed together outdoors in New York',
    width: 1500,
    height: 1071,
  },
  {
    src: 'images/client/wedding-03.webp',
    alt: 'Couple photographed beneath a waterfront gazebo at twilight over Long Island Sound',
    width: 1024,
    height: 731,
  },
  {
    src: 'images/client/wedding-05.webp',
    alt: 'Couple embracing under a white rose ceremony arch in natural light',
    width: 1024,
    height: 731,
  },
  {
    src: 'images/client/wedding-01.webp',
    alt: 'Bride and groom standing beside a grand piano inside a mirrored ballroom',
    width: 1024,
    height: 731,
  },
] as const;

export const heroMarqueeColB = [
  {
    src: 'images/client/hero-quince.webp',
    alt: 'Overhead quinceañera ballgown portrait framed by rose petals and crystal chandeliers',
    width: 1500,
    height: 1072,
  },
  {
    src: 'images/client/quince-06.webp',
    alt: 'Marble staircase quinceañera portrait framed below a tiered crystal chandelier',
    width: 1024,
    height: 731,
  },
  {
    src: 'images/client/quince-04.webp',
    alt: 'Quinceañera portrait in a sky-blue tulle gown under spring blossoms',
    width: 1024,
    height: 731,
  },
  {
    src: 'images/client/quince-02.webp',
    alt: 'Crimson and gold lace quinceañera crown portrait',
    width: 1024,
    height: 731,
  },
] as const;

export const posterCategories: PosterCategoryItem[] = [
  {
    title: 'Wedding Photography',
    tag: 'FULL-DAY STILLS',
    href: '#explorer',
    image: 'images/client/wedding-05.webp',
    alt: 'Couple embracing under a white rose ceremony arch in natural light',
    width: 1024,
    height: 731,
  },
  {
    title: '4K Cinema & Drone',
    tag: 'MULTI-CAMERA',
    href: '#explorer',
    image: 'images/client/wedding-03.webp',
    alt: 'Couple photographed beneath a waterfront gazebo at twilight over Long Island Sound',
    width: 1024,
    height: 731,
  },
  {
    title: 'Quinceañera Courts',
    tag: 'GALAS & WALTZ',
    href: '#explorer',
    image: 'images/client/quince-06.webp',
    alt: 'Marble staircase quinceañera portrait framed below a tiered crystal chandelier',
    width: 1024,
    height: 731,
  },
  {
    title: 'Bilingual DJ & MC',
    tag: 'EN / ES SOUND',
    href: '#explorer',
    image: 'images/client/quince-04.webp',
    alt: 'Quinceañera portrait in a sky-blue tulle gown under spring blossoms',
    width: 1024,
    height: 731,
  },
  {
    title: 'SFX, 360 & Limos',
    tag: 'SPARKLERS & FLEET',
    href: '#explorer',
    image: 'images/client/wedding-01.webp',
    alt: 'Bride and groom standing beside a grand piano inside a mirrored ballroom',
    width: 1024,
    height: 731,
  },
];

export const showcaseGallery: ShowcaseTile[] = [
  {
    src: 'images/client/wedding-01.webp',
    alt: 'Bride and groom standing beside a grand piano inside a mirrored ballroom',
    caption: 'Mirrored Ballroom Grand Piano Portrait',
    category: 'Wedding Reception',
    width: 1024,
    height: 731,
  },
  {
    src: 'images/client/quince-01.webp',
    alt: 'Champagne floral ballgown portrait lit beneath crystal chandeliers',
    caption: 'Crystal Chandelier Gala Portrait',
    category: 'Quinceañera',
    width: 1024,
    height: 731,
  },
  {
    src: 'images/client/wedding-02.webp',
    alt: 'Wedding ceremony and portrait detail photographed by M.C. Photography & Video',
    caption: 'Estate Grounds & Bridal Composition',
    category: 'Wedding Day',
    width: 1024,
    height: 731,
  },
  {
    src: 'images/client/quince-02.webp',
    alt: 'Crimson and gold lace quinceañera crown portrait photographed by M.C. Photography & Video',
    caption: 'Crimson & Gold Lace Crown Study',
    category: 'Quinceañera',
    width: 1024,
    height: 731,
  },
  {
    src: 'images/client/wedding-04.webp',
    alt: 'Close-up wedding portrait showing diamond ring on groom lapel beside bridal roses',
    caption: 'Ring & Floral Lapel Detail',
    category: 'Editorial Details',
    width: 1024,
    height: 731,
  },
  {
    src: 'images/client/quince-05.webp',
    alt: 'Quinceañera celebration portrait framed in evening lighting',
    caption: 'Evening Court Entrance & Lighting',
    category: 'Quinceañera',
    width: 1024,
    height: 731,
  },
  {
    src: 'images/client/wedding-06.webp',
    alt: 'Newlyweds walking beside a tiered stone garden fountain',
    caption: 'Tiered Stone Fountain Promenade',
    category: 'Estate Portraits',
    width: 1024,
    height: 731,
  },
  {
    src: 'images/client/quince-03.webp',
    alt: 'Reception portrait seated on an emerald velvet salon sofa',
    caption: 'Emerald Velvet Salon Sitting',
    category: 'Quinceañera',
    width: 1024,
    height: 731,
  },
];

export const studioData = {
  eyebrow: 'Queens studio · Since 2016',
  title: 'Queens photography, video, DJ, and limousine production',
  body: 'Mario Castro Photography & Video LLC runs in-house photography, 4K cinema, bilingual EN/ES emcees, original audio from M.C. Music Records, indoor SFX, and chauffeured vehicles.',
  image: 'images/client/wedding-03.webp',
  alt: 'Couple photographed beneath a waterfront gazebo at twilight over Long Island Sound',
  width: 1024,
  height: 731,
} as const;

export const processSteps = [
  {
    step: '01',
    title: 'Confirm your event date',
    description: 'Share venue, date, guest count, and desired coverage scope.',
  },
  {
    step: '02',
    title: 'Plan your Queens timeline',
    description: 'Set portrait stops, bilingual song edits, and floor specs with Mario Castro.',
  },
  {
    step: '03',
    title: 'Synchronized day-of production',
    description: 'One coordinated crew executes photo, 4K cinema, DJ/MC, indoor SFX, and limousines.',
  },
  {
    step: '04',
    title: 'Receive photo and 4K video',
    description: 'Delivered cleanly after one synchronized team runs your full celebration.',
  },
] as const;

export const chaptersData = {
  heading: 'Wedding and quinceañera events in three chapters',
  lead: 'From morning portraits before vows to the final sparkler dance across New York City and Long Island.',
  items: [
    {
      number: '01',
      title: 'Morning portraits and vows',
      shortTitle: 'Morning portraits & vows',
      tag: 'CHAPTER 01 · CEREMONY',
      description: 'Composed bridal and estate portraits followed by multi-camera 4K church or civil vows.',
      image: 'images/client/wedding-05.webp',
      alt: 'Couple embracing under a white rose ceremony arch in natural light',
      width: 1024,
      height: 731,
    },
    {
      number: '02',
      title: 'Quinceañera court and waltz',
      shortTitle: 'Quinceañera court & waltz',
      tag: 'CHAPTER 02 · CHOREOGRAPHY',
      description: 'Choreographed chambelanes and damas cues guided by bilingual emcees and M.C. Music Records tracks.',
      image: 'images/client/quince-06.webp',
      alt: 'Marble staircase quinceañera portrait framed below a tiered crystal chandelier',
      width: 1024,
      height: 731,
    },
    {
      number: '03',
      title: 'Reception DJ and cold sparklers',
      shortTitle: 'Reception DJ & cold sparklers',
      tag: 'CHAPTER 03 · EVENING GALA',
      description: 'Animated monograms, moving lights, dry-ice clouds, indoor cold sparklers, and LED robot appearances.',
      image: 'images/client/wedding-01.webp',
      alt: 'Bride and groom standing beside a grand piano inside a mirrored ballroom',
      width: 1024,
      height: 731,
    },
  ] satisfies ChapterItem[],
};

export const peekServices: ServicePeekItem[] = [
  {
    key: 'photo-video',
    name: 'Photography & 4K cinema',
    value: 'Full day',
    tag: 'DEPARTMENT · FULL DAY',
    summary: 'Editorial stills, multi-camera 4K video, FAA drone clips, and full ceremony edits.',
    image: 'images/client/wedding-06.webp',
    alt: 'Newlyweds walking beside a tiered stone garden fountain',
    width: 1024,
    height: 731,
  },
  {
    key: 'dj-mc',
    name: 'Bilingual DJ & M.C. Music Records',
    value: '5 to 6 hrs',
    tag: 'DEPARTMENT · 5 TO 6 HRS',
    summary: 'Insured EN/ES emcees, LED screens, moving head fixtures, and original studio tracks.',
    image: 'images/client/quince-04.webp',
    alt: 'Quinceañera portrait in a sky-blue tulle gown under spring blossoms',
    width: 1024,
    height: 731,
  },
  {
    key: 'sfx-booths-limo',
    name: 'Clouds, sparklers, 360 booths & limos',
    value: 'All-in-one',
    tag: 'DEPARTMENT · ALL-IN-ONE',
    summary: 'Dry-ice floor mist, indoor cold sparklers, monogram lighting, LED robot, and stretch limousines.',
    image: 'images/client/quince-03.webp',
    alt: 'Reception portrait seated on an emerald velvet salon sofa',
    width: 1024,
    height: 731,
  },
];

export const reviewsData: ReviewItem[] = [
  {
    author: 'Janielle Vazquez',
    occasion: 'NYC Event Coverage',
    venue: 'Queens',
    quote: 'Let us begin by saying that Mario is an absolute pro. Every detail from arrival to our final dance was handled with calm precision.',
  },
  {
    author: 'Derya K.',
    occasion: 'Wedding Photography',
    venue: 'New York',
    quote: 'The absolute best photographer. Mario and his crew cared about every angle, fold of the dress, and lighting cue throughout the night.',
  },
  {
    author: 'Sugeiby Rodriguez',
    occasion: 'Quinceañera & Video',
    venue: 'Bronx',
    quote: 'Muchas gracias a este gran equipo muy profesional, lo recomiendo. Excelente trabajo en cada momento de la noche.',
  },
];

export const venuesData: VenueItem[] = [
  { name: 'Terrace on the Park', area: 'Flushing Meadows, Queens' },
  { name: 'Crest Hollow Country Club', area: 'Woodbury, Long Island' },
  { name: 'Jericho Terrace', area: 'Mineola, Long Island' },
  { name: "Antun's", area: 'Queens Village, Queens' },
  { name: 'Marina del Rey', area: 'Throgs Neck, Bronx' },
  { name: 'Douglaston Manor', area: 'Douglaston, Queens' },
  { name: 'The Crescent Beach Club', area: 'Bayville, Long Island' },
  { name: 'Surf Club on the Sound', area: 'New Rochelle, Westchester' },
  { name: "Leonard's Palazzo", area: 'Great Neck, Long Island' },
  { name: 'Da Mikelle Illagio', area: 'Forest Hills, Queens' },
  { name: 'Villa Barone Manor', area: 'Throgs Neck, Bronx' },
  { name: "Maestro's Caterers", area: 'Bronxdale, Bronx' },
  { name: 'Worlds Fair Marina', area: 'Flushing, Queens' },
  { name: 'The Marquee Astoria', area: 'Astoria, Queens' },
  { name: 'Villa Russo', area: 'Richmond Hill, Queens' },
  { name: 'La Flor Terrace', area: 'East Tremont, Bronx' },
  { name: 'Metropolitan Ballroom', area: 'Gravesend, Brooklyn' },
  { name: 'Dreams NYC', area: 'New York City' },
];

export const tickerItems = [
  'WEDDING PHOTOGRAPHY',
  '4K CINEMA',
  'FAA DRONE CLIPS',
  'QUINCEAÑERA COURTS',
  'BILINGUAL EN / ES DJ',
  'M.C. MUSIC RECORDS',
  'INDOOR COLD SPARKLERS',
  'DRY-ICE CLOUDS',
  '360 PHOTO BOOTHS',
  'STRETCH LIMOUSINES',
  'QUEENS & LONG ISLAND',
  '18 NYC VENUES',
] as const;

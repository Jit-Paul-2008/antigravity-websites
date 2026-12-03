const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const asset = (path: string) => `${BASE_PATH}${path}`;

export const HOTEL_INFO = {
  name: "Hotel Lake Shilloi",
  category: "3-Star City Hotel",
  tagline:
    "Understated hotel offering warm rooms, a casual restaurant & a spa, plus a rooftop pool & bar.",
  description:
    "A 2-minute walk from iconic City Tower in the city centre, this unfussy hotel flanked by shops is 1 km from Dimapur train station and 3 km from the Science Centre. The warmly decorated rooms come with flat-screen TVs and Wi-Fi. Upgraded rooms and suites add sitting areas and/or air-conditioning. Amenities include an informal restaurant that serves Asian and Continental cuisines, as well as a rooftop terrace with a bar and an outdoor pool. There’s also a spa, event space and parking. A generator is on-site.",
  address: {
    street: "Above Vishal Mega Mart, Churches Colony",
    district: "Notun Bosti, Dimapur",
    landmark: "Circular Road, near City Tower",
    state: "Nagaland",
    postalCode: "797117",
    country: "India",
  },
  phone: "087947 14279",
  bookingUrl: "https://bookingengine.stayflexi.com/wk5rznn1/",
  instagramHandle: "@hotellakeshilloi",
  checkIn: "12:00 PM",
  checkOut: "12:00 PM",
  languages: ["English", "Hindi"],
  rating: {
    googleScore: "3.9",
    googleCount: "1,264",
    tripadvisorScore: "3.7",
    tripadvisorCount: "40",
    locationScore: "4.0",
    breakdown: [
      { stars: 5, percent: 43 },
      { stars: 4, percent: 28 },
      { stars: 3, percent: 17 },
      { stars: 2, percent: 5 },
      { stars: 1, percent: 7 },
    ],
  },
};

export interface RoomCategory {
  id: string;
  name: string;
  subtitle: string;
  rateNote: string;
  bedding: string;
  highlights: string[];
  description: string;
  image: string;
  imageAlt: string;
}

export const ROOMS: RoomCategory[] = [
  {
    id: "deluxe-double",
    name: "Deluxe Double or Twin Room",
    subtitle: "Warm timber & quiet city light",
    rateNote: "From ₹1,528 / night",
    bedding: "1 Double Bed or Twin Configuration",
    highlights: [
      "Air conditioning",
      "Free high-speed Wi-Fi",
      "Flat-screen TV",
      "Complimentary breakfast option",
    ],
    description:
      "Warmly decorated interiors with crisp cotton linens, dedicated work-and-tea corner, private en-suite shower, and daily housekeeping.",
    image: asset("/images/deluxe-suite.jpg"),
    imageAlt: "Warmly decorated Deluxe Suite bedroom at Hotel Lake Shilloi",
  },
  {
    id: "upgraded-suite",
    name: "Upgraded Suite",
    subtitle: "Separate sitting area & elevated calm",
    rateNote: "Direct seasonal rates on Stayflexi",
    bedding: "1 King Bed + Sitting Lounge",
    highlights: [
      "Dedicated sitting area",
      "Minibar & refrigerator",
      "Coffee & tea maker",
      "Full-service laundry access",
    ],
    description:
      "Generous floor plan designed for extended Dimapur stays, pairing a private lounge corner with quiet acoustic insulation above Notun Bosti.",
    image: asset("/images/lobby-lounge.jpg"),
    imageAlt: "Refined lounge and seating aesthetic at Hotel Lake Shilloi",
  },
  {
    id: "family-room",
    name: "Family Room",
    subtitle: "Space for unhurried group stays",
    rateNote: "Child-friendly accommodation",
    bedding: "Multi-bed Family Layout",
    highlights: [
      "Child-friendly layout",
      "24-hour front desk & room service",
      "On-site backup generator",
      "Lift access & baggage storage",
    ],
    description:
      "Thoughtfully arranged for families visiting Dimapur, steps from City Tower and a short ride to the Nagaland Science Centre and Zoological Park.",
    image: asset("/images/deluxe-suite.jpg"),
    imageAlt: "Spacious family room interior with natural morning light",
  },
];

export interface VenueChapter {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  image: string;
  imageAlt: string;
}

export const VENUES: VenueChapter[] = [
  {
    id: "rooftop-pool",
    kicker: "01 / Elevation",
    title: "Rooftop Pool & Bar",
    subtitle: "Adult-only outdoor pool above the city centre",
    description:
      "Set high above Circular Road, the rooftop terrace opens onto an outdoor pool and evening bar — a quiet vantage point as dusk settles over Dimapur.",
    details: [
      "Outdoor rooftop swimming pool",
      "Adult-only pool setting",
      "Evening rooftop bar & terrace seating",
      "Panoramic Notun Bosti views",
    ],
    image: asset("/images/rooftop-pool.jpg"),
    imageAlt: "Hotel Lake Shilloi rooftop terrace pool at golden-hour dusk",
  },
  {
    id: "wild-orchid",
    kicker: "02 / Dining",
    title: "Wild Orchid Restaurant",
    subtitle: "Asian, Continental & Indian table service",
    description:
      "An informal, welcoming dining room serving breakfast buffets each morning alongside freshly prepared Asian, Indian, and Continental dishes.",
    details: [
      "Complimentary breakfast buffet",
      "Asian, Continental & Indian cuisines",
      "Full table service & in-room dining",
      "Vegetarian & vegan selections",
    ],
    image: asset("/images/wild-orchid.jpg"),
    imageAlt: "Wild Orchid Restaurant dining room at Hotel Lake Shilloi",
  },
  {
    id: "aram-spa",
    kicker: "03 / Wellness",
    title: "Aram Spa & Beauty",
    subtitle: "Restorative massage & quiet recovery",
    description:
      "Tucked away from the city pace, Aram Spa & Beauty offers tailored massage therapies and wellness treatments for travellers arriving from across Nagaland.",
    details: [
      "Full-service spa treatments",
      "Restorative massage therapies",
      "Salon & beauty services",
      "Calm, candlelit treatment suites",
    ],
    image: asset("/images/aram-spa.jpg"),
    imageAlt: "Aram Spa & Beauty treatment room with warm stone and linen",
  },
  {
    id: "events-terrace",
    kicker: "04 / Gatherings",
    title: "Banquet, Conference & Terrace Garden",
    subtitle: "Business centre & celebration spaces",
    description:
      "Flexible meeting rooms, a banquet hall, and an open-air terrace garden equipped for corporate briefings, receptions, and family gatherings in central Dimapur.",
    details: [
      "Banquet & conference halls",
      "Open-air terrace garden",
      "Business centre & high-speed Wi-Fi",
      "Free valet & guest parking",
    ],
    image: asset("/images/lobby-lounge.jpg"),
    imageAlt: "Hotel Lake Shilloi reception lounge and gathering space",
  },
];

export const LANDMARKS = [
  { name: "City Tower (Clock Tower)", distance: "2 min walk", mode: "City Centre" },
  { name: "Dimapur Railway Station", distance: "1 km", mode: "3 min drive" },
  { name: "Nagaland Science Centre", distance: "3 km", mode: "9 min taxi" },
  { name: "Kachari Rajbari Ruins", distance: "Central Dimapur", mode: "10 min taxi" },
  { name: "Nagaland Zoological Park", distance: "Rangapahar", mode: "24 min taxi" },
];

export const GUEST_QUOTES = [
  {
    quote:
      "The best manager to talk with & a must stay place. Good breakfast & clean rooms right in the centre of Dimapur.",
    topic: "Hospitality & Breakfast",
  },
  {
    quote:
      "Prime central location near City Tower, helpful reception and restaurant staff, and relaxing spa services after travel.",
    topic: "Location & Wellness",
  },
  {
    quote:
      "Quiet, great-value stay with attentive staff and comfortable rooms — easy access to the railway station and local markets.",
    topic: "Value & Comfort",
  },
];

export const SUSTAINABILITY_PILLARS = [
  {
    title: "Energy & Operations",
    items: [
      "Carbon-free energy sources & efficient HVAC",
      "Energy-saving thermostats & LED lighting",
      "On-site backup generator for uninterrupted stays",
    ],
  },
  {
    title: "Zero Single-Use Plastic",
    items: [
      "No polystyrene or single-use plastic bottles & straws",
      "Refillable eco-friendly toiletries & water bottle stations",
      "Compostable takeaway containers & cutlery",
    ],
  },
  {
    title: "Responsible Sourcing",
    items: [
      "Locally sourced, organic food & beverages",
      "Organic cage-free eggs & plant-forward menu options",
      "Independent water audit & water-efficient fixtures",
    ],
  },
];

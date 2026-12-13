export interface NavItem {
  label: string;
  href: string;
}

export interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export type GalleryCategory = "All" | "Front" | "Reception" | "Rooms";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  aspect: "portrait" | "landscape";
}

export type AmenityIconKey =
  | "Wifi"
  | "BedDouble"
  | "UtensilsCrossed"
  | "Car"
  | "ConciergeBell"
  | "Snowflake"
  | "Sparkles"
  | "ShieldCheck"
  | "Coffee";

export interface AmenityItem {
  id: string;
  icon: AmenityIconKey;
  title: string;
  text: string;
  detail: string;
}

export interface RoomSuite {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  size: string;
  occupancy: string;
  bedType: string;
  ratePerNight: string;
  image: string;
  galleryImages: string[];
  highlights: string[];
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  origin: string;
  stayType: string;
}

export const siteConfig = {
  brandShort: "JG",
  brandName: "Hotel The Jass Grand",
  logo: "/logo/logo-transparent.png",
  city: "Bareilly, Uttar Pradesh, India",
  address: "Civil Lines, Bareilly, Uttar Pradesh 243001, India",
  phone: process.env.NEXT_PUBLIC_HOTEL_PHONE ?? "+91 581 255 0100",
  email: process.env.NEXT_PUBLIC_HOTEL_EMAIL ?? "reservations@jassgrand.com",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "915812550100",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://jassgrand.com",
  mapEmbed:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED ||
    "https://www.google.com/maps?q=Hotel+The+Jass+Grand+Bareilly+Uttar+Pradesh&output=embed",
  directions:
    "https://www.google.com/maps/search/?api=1&query=Hotel+The+Jass+Grand+Bareilly",
} as const;

export const nav: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Rooms", href: "/rooms" },
  { label: "Amenities", href: "/amenities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Location", href: "/location" },
];

export const heroSlides: HeroSlide[] = [
  {
    id: "hero-6436",
    src: "/herosection/IMG_6436.JPG",
    alt: "Hotel The Jass Grand signature interior showcase",
    caption: "Timeless Elegance",
  },
  {
    id: "hero-6438",
    src: "/herosection/IMG_6438.JPG",
    alt: "Hotel The Jass Grand architectural ambiance",
    caption: "Warm Hospitality",
  },
  {
    id: "hero-6439",
    src: "/herosection/IMG_6439.JPG",
    alt: "Hotel The Jass Grand refined space",
    caption: "Curated Luxury",
  },
  {
    id: "hero-6467",
    src: "/herosection/IMG_6467.JPG",
    alt: "Hotel The Jass Grand bespoke suite comfort",
    caption: "Restorative Comfort",
  },
  {
    id: "hero-6479",
    src: "/herosection/IMG_6479.JPG",
    alt: "Hotel The Jass Grand evening atmosphere",
    caption: "Quiet Sanctuary",
  },
  {
    id: "hero-6480",
    src: "/herosection/IMG_6480.JPG",
    alt: "Hotel The Jass Grand hospitality experience",
    caption: "Exceptional Stay",
  },
];

export const gallery: GalleryItem[] = [
  // Front (6 images)
  {
    id: "front-6431",
    src: "/front/IMG_6431.JPG",
    alt: "Hotel The Jass Grand front exterior view",
    title: "Grand Facade",
    category: "Front",
    aspect: "landscape",
  },
  {
    id: "front-6427",
    src: "/front/IMG_6427.JPG",
    alt: "Hotel The Jass Grand banquet and main entrance",
    title: "Hotel & Banquet Entrance",
    category: "Front",
    aspect: "portrait",
  },
  {
    id: "front-6434",
    src: "/front/IMG_6434.JPG",
    alt: "Hotel The Jass Grand wide front elevation",
    title: "Arrival Portico",
    category: "Front",
    aspect: "landscape",
  },
  {
    id: "front-6428",
    src: "/front/IMG_6428.JPG",
    alt: "Architectural facade and illuminated signage at Jass Grand",
    title: "The Jass Grand Crest",
    category: "Front",
    aspect: "portrait",
  },
  {
    id: "front-6432",
    src: "/front/IMG_6432.JPG",
    alt: "Main entrance steps and floral welcoming arch",
    title: "Ceremonial Welcome",
    category: "Front",
    aspect: "portrait",
  },
  {
    id: "front-6433",
    src: "/front/IMG_6433.JPG",
    alt: "Front courtyard and hotel entrance approach",
    title: "Front Courtyard",
    category: "Front",
    aspect: "portrait",
  },

  // Reception (7 images)
  {
    id: "reception-6440",
    src: "/reception/IMG_6440.JPG",
    alt: "Illuminated JG crest and walnut fluted reception desk",
    title: "Concierge & Reception",
    category: "Reception",
    aspect: "portrait",
  },
  {
    id: "reception-6449",
    src: "/reception/IMG_6449.JPG",
    alt: "Wide view of the marble reception hall",
    title: "The Grand Lobby",
    category: "Reception",
    aspect: "landscape",
  },
  {
    id: "reception-6450",
    src: "/reception/IMG_6450.JPG",
    alt: "Reception seating lounge and warm architectural lighting",
    title: "Lobby Lounge",
    category: "Reception",
    aspect: "landscape",
  },
  {
    id: "reception-6451",
    src: "/reception/IMG_6451.JPG",
    alt: "Reception foyer and guest check-in counter",
    title: "Guest Foyer",
    category: "Reception",
    aspect: "landscape",
  },
  {
    id: "reception-6441",
    src: "/reception/IMG_6441.JPG",
    alt: "Front desk detail with world time clocks and wood paneling",
    title: "24/7 Front Desk",
    category: "Reception",
    aspect: "portrait",
  },
  {
    id: "reception-6453",
    src: "/reception/IMG_6453.JPG",
    alt: "Marble flooring and warm cove-lit reception hall",
    title: "Atrium Passage",
    category: "Reception",
    aspect: "portrait",
  },
  {
    id: "reception-6456",
    src: "/reception/IMG_6456.JPG",
    alt: "Reception entry corridor and glass doors",
    title: "Welcome Gallery",
    category: "Reception",
    aspect: "portrait",
  },

  // Rooms (10 images)
  {
    id: "rooms-6458",
    src: "/rooms/IMG_6458.JPG",
    alt: "Deluxe King Room with geometric headboard wall and work desk",
    title: "Deluxe King Room",
    category: "Rooms",
    aspect: "landscape",
  },
  {
    id: "rooms-6465",
    src: "/rooms/IMG_6465.JPG",
    alt: "Executive Suite with spacious king bed and warm lighting",
    title: "Executive Suite",
    category: "Rooms",
    aspect: "landscape",
  },
  {
    id: "rooms-6466",
    src: "/rooms/IMG_6466.JPG",
    alt: "Executive Suite seating and wardrobe detailing",
    title: "Suite Living Corner",
    category: "Rooms",
    aspect: "landscape",
  },
  {
    id: "rooms-6473",
    src: "/rooms/IMG_6473.JPG",
    alt: "Luxury room interior with soft ambient illumination",
    title: "Premier King Chamber",
    category: "Rooms",
    aspect: "landscape",
  },
  {
    id: "rooms-6474",
    src: "/rooms/IMG_6474.JPG",
    alt: "Presidential Suite bedroom with plush linens",
    title: "The Jass Presidential",
    category: "Rooms",
    aspect: "landscape",
  },
  {
    id: "rooms-6459",
    src: "/rooms/IMG_6459.JPG",
    alt: "Deluxe room vertical view of mirror and bedding",
    title: "Bespoke Vanity & Desk",
    category: "Rooms",
    aspect: "portrait",
  },
  {
    id: "rooms-6461",
    src: "/rooms/IMG_6461.JPG",
    alt: "Suite interior lighting and textured wall paneling",
    title: "Warm Cove Lighting",
    category: "Rooms",
    aspect: "portrait",
  },
  {
    id: "rooms-6463",
    src: "/rooms/IMG_6463.JPG",
    alt: "Guest room comfort seating and bedside table",
    title: "Bedside Comfort",
    category: "Rooms",
    aspect: "portrait",
  },
  {
    id: "rooms-6464",
    src: "/rooms/IMG_6464.JPG",
    alt: "Appointed guest room with crisp white and gold accents",
    title: "Signature Linens",
    category: "Rooms",
    aspect: "portrait",
  },
  {
    id: "rooms-6478",
    src: "/rooms/IMG_6478.JPG",
    alt: "Refined suite bath and dressing area",
    title: "Suite Detailing",
    category: "Rooms",
    aspect: "portrait",
  },
];

export const featuredGallery: GalleryItem[] = [
  gallery[0], // Grand Facade (/front/IMG_6431.JPG)
  gallery[7], // The Grand Lobby (/reception/IMG_6449.JPG)
  gallery[13], // Deluxe King Room (/rooms/IMG_6458.JPG)
  gallery[8], // Lobby Lounge (/reception/IMG_6450.JPG)
  gallery[14], // Executive Suite (/rooms/IMG_6465.JPG)
  gallery[2], // Arrival Portico (/front/IMG_6434.JPG)
];

export const amenities: AmenityItem[] = [
  {
    id: "wifi",
    icon: "Wifi",
    title: "High-Speed Wi-Fi",
    text: "Dedicated fiber connectivity across every suite, lounge, and banquet hall.",
    detail: "Complimentary enterprise-grade wireless coverage with private VLAN support.",
  },
  {
    id: "rooms",
    icon: "BedDouble",
    title: "Signature Suites",
    text: "Plush 400-thread-count linens, acoustic glazing, and warm dimmable lighting.",
    detail: "Thoughtfully proportioned rooms crafted for restorative sleep and quiet focus.",
  },
  {
    id: "dining",
    icon: "UtensilsCrossed",
    title: "Curated Dining",
    text: "Multi-cuisine fine dining celebrating North Indian heritage and global classics.",
    detail: "In-room dining available late into the evening with chef-curated tasting menus.",
  },
  {
    id: "parking",
    icon: "Car",
    title: "Valet & Parking",
    text: "Secure, monitored on-site parking with attentive arrival assistance.",
    detail: "24-hour guarded premises with direct portico access for effortless arrivals.",
  },
  {
    id: "concierge",
    icon: "ConciergeBell",
    title: "24/7 Concierge",
    text: "Round-the-clock front desk, travel desk, and bespoke celebration planning.",
    detail: "Discreet, personalized service tailored to business and leisure guests.",
  },
  {
    id: "climate",
    icon: "Snowflake",
    title: "Climate Control",
    text: "Whisper-quiet individual climate zoning in every room and public space.",
    detail: "Precision temperature and air purification calibrated for year-round comfort.",
  },
];

export const rooms: RoomSuite[] = [
  {
    id: "deluxe-room",
    slug: "deluxe-king",
    name: "Deluxe King Room",
    tagline: "Warm minimalism for the discerning traveler",
    size: "340 sq. ft.",
    occupancy: "2 Adults",
    bedType: "King Bed",
    ratePerNight: "₹5,500",
    image: "/rooms/IMG_6458.JPG",
    galleryImages: [
      "/rooms/IMG_6458.JPG",
      "/rooms/IMG_6459.JPG",
      "/rooms/IMG_6463.JPG",
    ],
    highlights: ["Acoustic Window Glazing", "Rain Shower", "Work Desk", "Artisanal Tea Bar"],
    description:
      "Framed in warm wood paneling and soft gold accents, the Deluxe King Room balances understated serenity with modern conveniences.",
  },
  {
    id: "executive-suite",
    slug: "executive-suite",
    name: "Executive Suite",
    tagline: "Expanded living space with private lounge seating",
    size: "520 sq. ft.",
    occupancy: "2 Adults + 1 Child",
    bedType: "King Bed + Lounge",
    ratePerNight: "₹8,200",
    image: "/rooms/IMG_6465.JPG",
    galleryImages: [
      "/rooms/IMG_6465.JPG",
      "/rooms/IMG_6466.JPG",
      "/rooms/IMG_6461.JPG",
    ],
    highlights: ["Separate Living Alcove", "24/7 Butler Call", "Complimentary Breakfast", "City View"],
    description:
      "Designed for extended stays and private meetings, offering generous proportions, bespoke upholstery, and curated lighting.",
  },
  {
    id: "jass-presidential",
    slug: "presidential-suite",
    name: "The Jass Presidential",
    tagline: "Our flagship sanctuary of timeless luxury",
    size: "840 sq. ft.",
    occupancy: "4 Guests",
    bedType: "Master King + Dining",
    ratePerNight: "₹14,500",
    image: "/rooms/IMG_6474.JPG",
    galleryImages: [
      "/rooms/IMG_6474.JPG",
      "/rooms/IMG_6473.JPG",
      "/rooms/IMG_6478.JPG",
    ],
    highlights: ["Private Dining Table", "Soaking Tub", "Priority Chauffeur", "VIP Check-In"],
    description:
      "The pinnacle of Hotel The Jass Grand—an expansive corner suite pairing residential warmth with ceremonial hospitality.",
  },
];

export const testimonials: TestimonialItem[] = [
  {
    id: "t-1",
    quote:
      "The quiet elegance of the reception, the warm lighting, and the attentiveness of the staff make Jass Grand unmatched in Bareilly.",
    author: "Vikramaditya Mehta",
    origin: "New Delhi",
    stayType: "Executive Suite",
  },
  {
    id: "t-2",
    quote:
      "Every detail—from the marble reception to the late-evening dining service—feels deeply considered and effortlessly refined.",
    author: "Ananya & Rohan Kapoor",
    origin: "Lucknow",
    stayType: "Anniversary Stay",
  },
  {
    id: "t-3",
    quote:
      "A true boutique sanctuary. Peaceful rooms, impeccable cleanliness, and a team that anticipates what you need before you ask.",
    author: "Dr. Siddharth Verma",
    origin: "Chandigarh",
    stayType: "Business Travel",
  },
];

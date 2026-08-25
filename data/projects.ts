export interface Project {
  id: string;
  slug: string;
  title: string;
  developer: string;
  location: string;
  region: 'Kandivali East' | 'Kandivali West';
  subLocation: string;
  bhkOptions: string[];
  startingPrice: string;
  priceValue: number; // in Lakhs for filtering
  carpetArea: string;
  possessionDate: string;
  reraId: string;
  heroImage: string;
  images: string[];
  videos?: string[];
  brochures?: { title: string; url: string }[];
  highlights: string[];
  amenities: string[];
  floorPlans: {
    bhk: string;
    area: string;
    price: string;
    image: string;
  }[];
  brochureUrl?: string;
  isFeatured?: boolean;
  isNewLaunch?: boolean;
  googleMapsUrl?: string;
  towerAvailability?: string;
}

export const BROKER_INFO = {
  name: "Vinay Pal Real Estate",
  channelPartnerTitle: "Authorized Channel Partner (MahaRERA Registered)",
  agentName: "Vinay Baijnath Pal",
  phone: "+91 98198 51973",
  whatsappNumber: "919819851973", // Direct WhatsApp API link for buyer inquiries
  email: "contact@vinaypalrealestate.com",
  officeAddress: "Tehsil Thane, Pin 401107 / Kandivali Region Office, Mumbai, Maharashtra",
  reraNumber: "A51700030731",
};

export const KANDIVALI_PROJECTS: Project[] = [
  {
    id: "proj-godrej-reserve",
    slug: "godrej-reserve-kandivali-east",
    title: "Godrej Reserve",
    developer: "Godrej Properties Limited",
    location: "Lokhandwala Township, Kandivali East (Opp. Growel's Mall)",
    region: "Kandivali East",
    subLocation: "Lokhandwala Township",
    bhkOptions: ["3 BHK", "4 BHK"],
    startingPrice: "₹ 5.95 Cr*",
    priceValue: 595,
    carpetArea: "1470 - 2000+ sq.ft.",
    possessionDate: "June 2030",
    reraId: BROKER_INFO.reraNumber, // A51700030731
    heroImage: "/property-assets/godrej/hero.jpg",
    googleMapsUrl: "https://maps.app.goo.gl/kg35KUF5umYuj8SE7",
    towerAvailability: "Tower 1 & 2 Available for Sale (Q1 2026) | Tower 3, 4 & 5 Sold Out",
    images: [
      "/property-assets/godrej/img-1.jpg",
      "/property-assets/godrej/img-2.jpg",
      "/property-assets/godrej/img-3.jpg",
      "/property-assets/godrej/img-4.jpg",
      "/property-assets/godrej/img-5.jpg"
    ],
    videos: [
      "/property-assets/godrej/video-1.mp4",
      "/property-assets/godrej/video-2.mp4",
      "/property-assets/godrej/video-3.mp4",
      "/property-assets/godrej/video-4.mp4",
      "/property-assets/godrej/video-5.mp4"
    ],
    brochures: [
      { title: "Godrej Reserve Mini Docket", url: "/property-assets/godrej/mini-docket.pdf" },
      { title: "Tower 1 Booklet", url: "/property-assets/godrej/tower1-booklet.pdf" },
      { title: "Tower 2 Booklet", url: "/property-assets/godrej/tower2-booklet.pdf" },
      { title: "3 BHK Titan Jodi Option Plan", url: "/property-assets/godrej/titan-jodi-plan.pdf" }
    ],
    highlights: [
      "18.6 Acres Freehold Land Development near Western Express Highway (WEH)",
      "Strategically Located Opposite Growel's Mall with Direct Access to WEH",
      "Akurli Metro Station (5 Mins Walk) | Kandivali Railway Station (8 Mins Walk)",
      "Landmark G+51 Storey High-Rise Towers (6 Towers Planned, 5 Launched)",
      "Tower 1 & 2 Available for Sale (East-West Entry/Exit Layouts) | Tower 3, 4 & 5 Sold Out",
      "57,000 sq. ft. Grand Clubhouse + 3.6 Acres Podium & 2.4 Acres 'Mother Earth' Greens (45+ Amenities)",
      "All Residences with Balconies* + Custom Jodi Apartment Options Available",
      "7 Levels of Surface Parking & Approx. 50% Open Spaces"
    ],
    amenities: [
      "57,000 sq. ft. Grand Clubhouse",
      "3.6 Acres Podium Amenities",
      "2.4 Acres Mother Earth Greens",
      "45+ Lifestyle Amenities",
      "All Residences with Balconies*",
      "Jodi Options Available",
      "7 Levels Surface Parking",
      "50% Open Spaces",
      "Swimming Pool",
      "Sky Lounge",
      "Gymnasium"
    ],
    floorPlans: [
      { bhk: "3 BHK Premium", area: "1470 sq.ft.", price: "₹ 5.95 Cr*", image: "/property-assets/godrej/img-1.jpg" },
      { bhk: "4 BHK Royal Suite", area: "2000+ sq.ft.", price: "₹ 7.95 Cr*", image: "/property-assets/godrej/img-2.jpg" }
    ],
    isFeatured: true,
    isNewLaunch: true
  },
  {
    id: "proj-mahindra-vista",
    slug: "mahindra-vista-kandivali-east",
    title: "Mahindra Vista",
    developer: "Mahindra Lifespaces",
    location: "Akurli Road, Kandivali East",
    region: "Kandivali East",
    subLocation: "Akurli Road",
    bhkOptions: ["1 BHK", "2 BHK", "3 BHK", "4 BHK"],
    startingPrice: "₹ 1.46 Cr*",
    priceValue: 146,
    carpetArea: "432 - 1624 sq.ft.",
    possessionDate: "June 2031",
    reraId: BROKER_INFO.reraNumber, // A51700030731
    heroImage: "/property-assets/mahindra/hero.jpg",
    images: [
      "/property-assets/mahindra/img-1.jpg",
      "/property-assets/mahindra/img-2.jpg",
      "/property-assets/mahindra/img-3.jpg",
      "/property-assets/mahindra/img-4.jpg",
      "/property-assets/mahindra/img-5.jpg",
      "/property-assets/mahindra/img-6.jpg",
      "/property-assets/mahindra/img-7.jpg",
      "/property-assets/mahindra/img-8.jpg",
      "/property-assets/mahindra/img-9.jpg",
      "/property-assets/mahindra/img-10.jpg",
      "/property-assets/mahindra/img-11.jpg",
      "/property-assets/mahindra/img-12.jpg"
    ],
    videos: [
      "/property-assets/mahindra/video-1.mp4"
    ],
    highlights: [
      "10 Acres Freehold Land | Iconic G+6+33 Luxury Towers",
      "3.5 Acres Lush Greens & 28,000 sq.ft. Biophilic Clubhouse",
      "Infinity Pool with colonnade pathway",
      "Construction in full swing | Home of Positive Energy",
      "All-Inclusive Pricing & Flexi Payment Options"
    ],
    amenities: ["Biophilic Clubhouse", "Infinity Pool", "Landscaped Podium", "Gymnasium", "Kids Play Area"],
    floorPlans: [
      { bhk: "1 BHK Compact", area: "432 sq.ft.", price: "₹ 1.46 Cr*", image: "/property-assets/mahindra/img-1.jpg" },
      { bhk: "2 BHK Luxury", area: "600 sq.ft.", price: "₹ 2.12 Cr*", image: "/property-assets/mahindra/img-4.jpg" }
    ],
    isFeatured: true,
    isNewLaunch: true
  },
  {
    id: "proj-shapoorji-thakur-village",
    slug: "shapoorji-pallonji-thakur-village-kandivali",
    title: "Shapoorji Pallonji Sanctuary",
    developer: "Shapoorji Pallonji Real Estate",
    location: "Thakur Village, Kandivali East",
    region: "Kandivali East",
    subLocation: "Thakur Village",
    bhkOptions: ["3 BHK", "4 BHK Suite"],
    startingPrice: "₹ 4.35 Cr*",
    priceValue: 435,
    carpetArea: "1320 - 1600 sq.ft.",
    possessionDate: "December 2028",
    reraId: BROKER_INFO.reraNumber, // A51700030731
    heroImage: "/property-assets/shapoorji/hero.jpg",
    images: [
      "/property-assets/shapoorji/img-1.jpg"
    ],
    brochures: [
      { title: "Shapoorji Pallonji 3 BHK Floor Plan", url: "/property-assets/shapoorji/floor-plan-3bhk.pdf" },
      { title: "SPRE Kandivali Opportunity Document (Rev)", url: "/property-assets/shapoorji/opportunity-doc.pdf" }
    ],
    highlights: [
      "Rare high-rise sanctuary in heart of Thakur Village",
      "Two dedicated towers of exclusive 3 & 4 BHK residences",
      "9 Floors Grand Podium & 2 Amenity Floors (50+ Amenities)",
      "Excellent connectivity to Metro, Highway, Schools & Malls",
      "Pre-Launch EOI Priority Booking Open"
    ],
    amenities: ["Grand Podium", "Sky Lounge", "Infinity Edge Pool", "Banquet Hall", "Tennis Court", "Mini Theatre"],
    floorPlans: [
      { bhk: "3 BHK Exclusive", area: "1320 sq.ft.", price: "₹ 4.35 Cr*", image: "/property-assets/shapoorji/img-1.jpg" }
    ],
    isFeatured: true,
    isNewLaunch: true
  },
  {
    id: "proj-uk-realty",
    slug: "uk-realty-western-corridor",
    title: "UK Realty Iconic Residences",
    developer: "UK Realty",
    location: "Goregaon East, Mumbai (Surrounded by Aarey Greenery)",
    region: "Kandivali West",
    subLocation: "Goregaon East Corridor",
    bhkOptions: ["1 BHK", "2 BHK"],
    startingPrice: "₹ 1.19 Cr*",
    priceValue: 119,
    carpetArea: "450 - 700+ sq.ft.",
    possessionDate: "December 2027",
    reraId: BROKER_INFO.reraNumber, // A51700030731
    heroImage: "/property-assets/uk-realty/hero.jpg",
    towerAvailability: "🔥 EARLY PRIORITY | EOI Window Opens 4th September 2026 (1 BHK ₹1 Lakh EOI | 2 BHK ₹2 Lakh EOI)",
    images: [
      "/property-assets/uk-realty/img-1.jpg",
      "/property-assets/uk-realty/img-2.jpg",
      "/property-assets/uk-realty/img-3.jpg",
      "/property-assets/uk-realty/img-4.jpg"
    ],
    highlights: [
      "Goregaon East's Next Iconic Address - Premium Residential Development",
      "Thoughtfully Designed Expansive 1 & 2 BHK Residences Surrounded by Aarey Greenery",
      "Full-Depth Private Decks Facing Panoramic Aarey Forest Views",
      "1 BHK (450+ sq.ft. Carpet) @ ₹ 1.19 Cr++ | 2 BHK (700+ sq.ft. Carpet) @ ₹ 1.69 Cr++",
      "🔥 Early Priority EOI Opportunity Opens 4th September 2026 (1 BHK: ₹1 Lakh EOI | 2 BHK: ₹2 Lakh EOI)",
      "Limited Priority Registrations Available to Secure Preferred Floor & Flat Configuration Before Official Launch"
    ],
    amenities: [
      "Private Decks Facing Aarey Forest",
      "Rooftop Garden",
      "Fitness Center",
      "Co-working Lounge",
      "24/7 Multi-tier Security"
    ],
    floorPlans: [
      { bhk: "1 BHK Deck Residence", area: "450+ sq.ft.", price: "₹ 1.19 Cr*", image: "/property-assets/uk-realty/img-1.jpg" },
      { bhk: "2 BHK Luxury Deck Residence", area: "700+ sq.ft.", price: "₹ 1.69 Cr*", image: "/property-assets/uk-realty/img-2.jpg" }
    ],
    isFeatured: true,
    isNewLaunch: true
  }
];

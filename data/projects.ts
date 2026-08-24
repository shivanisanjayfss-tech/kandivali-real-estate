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
    slug: "godrej-tranquil-kandivali-east",
    title: "Godrej Reserve & Tranquil",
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
    heroImage: "/api/assets/file?path=property-assets/Godrej_Reserve/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%203.01.17%20PM%20(1).jpeg",
    images: [
      "/api/assets/file?path=property-assets/Godrej_Reserve/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%203.01.17%20PM%20(1).jpeg",
      "/api/assets/file?path=property-assets/Godrej_Reserve/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%203.01.17%20PM%20(2).jpeg",
      "/api/assets/file?path=property-assets/Godrej_Reserve/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%203.01.15%20PM.jpeg",
      "/api/assets/file?path=property-assets/Godrej_Reserve/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%203.01.16%20PM.jpeg",
      "/api/assets/file?path=property-assets/Godrej_Reserve/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%203.01.17%20PM.jpeg"
    ],
    videos: [
      "/api/assets/file?path=property-assets/Godrej_Reserve/Images%20%26%20Videos/WhatsApp%20Video%202026-08-21%20at%203.01.16%20PM.mp4",
      "/api/assets/file?path=property-assets/Godrej_Reserve/Images%20%26%20Videos/WhatsApp%20Video%202026-08-21%20at%203.01.16%20PM%20(1).mp4",
      "/api/assets/file?path=property-assets/Godrej_Reserve/Images%20%26%20Videos/WhatsApp%20Video%202026-08-21%20at%203.01.17%20PM.mp4",
      "/api/assets/file?path=property-assets/Godrej_Reserve/Images%20%26%20Videos/WhatsApp%20Video%202026-08-21%20at%203.01.18%20PM.mp4",
      "/api/assets/file?path=property-assets/Godrej_Reserve/Images%20%26%20Videos/WhatsApp%20Video%202026-08-21%20at%203.01.18%20PM%20(2).mp4"
    ],
    brochures: [
      { title: "Godrej Reserve Mini Docket", url: "/api/assets/file?path=property-assets/Godrej_Reserve/Images%20%26%20Videos/Godrej_Reserve_Mini_Docket-1.pdf" },
      { title: "Tower 1 Booklet", url: "/api/assets/file?path=property-assets/Godrej_Reserve/Images%20%26%20Videos/TOWER%201%20Booklet_For%20Print.pdf" },
      { title: "Tower 2 Booklet", url: "/api/assets/file?path=property-assets/Godrej_Reserve/Images%20%26%20Videos/T2%20Booklet.pdf" },
      { title: "3 BHK Titan Jodi Option Plan", url: "/api/assets/file?path=property-assets/Godrej_Reserve/Images%20%26%20Videos/3%20BED%20TITAN%20JODI%20OPT-1.pdf" }
    ],
    highlights: [
      "18.6 Acres Freehold Land near Western Express Highway",
      "5 Mins from Akurli Metro Station (Line 7) & Growel's Mall",
      "Landmark G+51 Storey High-rise Towers with National Park views",
      "57,000 sq. ft. Grand Clubhouse & 45+ Lifestyle Amenities",
      "Zero Stamp Duty Offer Available"
    ],
    amenities: ["Swimming Pool", "Clubhouse", "Sky Lounge", "Gymnasium", "Kids Play Area", "Squash Court", "EV Charging"],
    floorPlans: [
      { bhk: "3 BHK Grand", area: "1470 sq.ft.", price: "₹ 5.95 Cr*", image: "/api/assets/file?path=property-assets/Godrej_Reserve/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%203.01.17%20PM%20(1).jpeg" },
      { bhk: "4 BHK Royal Titan", area: "2000+ sq.ft.", price: "₹ 7.95 Cr*", image: "/api/assets/file?path=property-assets/Godrej_Reserve/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%203.01.17%20PM%20(2).jpeg" }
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
    heroImage: "/api/assets/file?path=property-assets/Mahindra%20Vista/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%204.44.02%20PM.jpeg",
    images: [
      "/api/assets/file?path=property-assets/Mahindra%20Vista/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%204.44.02%20PM.jpeg",
      "/api/assets/file?path=property-assets/Mahindra%20Vista/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%204.44.02%20PM%20(1).jpeg",
      "/api/assets/file?path=property-assets/Mahindra%20Vista/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%204.44.02%20PM%20(2).jpeg",
      "/api/assets/file?path=property-assets/Mahindra%20Vista/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%204.44.03%20PM.jpeg",
      "/api/assets/file?path=property-assets/Mahindra%20Vista/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%204.44.03%20PM%20(1).jpeg",
      "/api/assets/file?path=property-assets/Mahindra%20Vista/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%204.44.03%20PM%20(2).jpeg",
      "/api/assets/file?path=property-assets/Mahindra%20Vista/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%204.44.04%20PM.jpeg",
      "/api/assets/file?path=property-assets/Mahindra%20Vista/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%204.44.04%20PM%20(1).jpeg",
      "/api/assets/file?path=property-assets/Mahindra%20Vista/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%204.44.04%20PM%20(2).jpeg",
      "/api/assets/file?path=property-assets/Mahindra%20Vista/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%204.44.04%20PM%20(3).jpeg",
      "/api/assets/file?path=property-assets/Mahindra%20Vista/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%204.44.05%20PM.jpeg",
      "/api/assets/file?path=property-assets/Mahindra%20Vista/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%204.44.05%20PM%20(1).jpeg"
    ],
    videos: [
      "/api/assets/file?path=property-assets/Mahindra%20Vista/Images%20%26%20Videos/WhatsApp%20Video%202026-08-22%20at%204.02.06%20PM.mp4"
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
      { bhk: "1 BHK Compact", area: "432 sq.ft.", price: "₹ 1.46 Cr*", image: "/api/assets/file?path=property-assets/Mahindra%20Vista/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%204.44.02%20PM.jpeg" },
      { bhk: "2 BHK Luxury", area: "600 sq.ft.", price: "₹ 2.12 Cr*", image: "/api/assets/file?path=property-assets/Mahindra%20Vista/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%204.44.03%20PM.jpeg" }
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
    heroImage: "/api/assets/file?path=property-assets/Shapoorji%20Pallonji/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%204.10.36%20PM.jpeg",
    images: [
      "/api/assets/file?path=property-assets/Shapoorji%20Pallonji/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%204.10.36%20PM.jpeg"
    ],
    brochures: [
      { title: "Shapoorji Pallonji 3 BHK Floor Plan", url: "/api/assets/file?path=property-assets/Shapoorji%20Pallonji/Images%20%26%20Videos/Floor%20Plan%203BHK.pdf" },
      { title: "SPRE Kandivali Opportunity Document (Rev)", url: "/api/assets/file?path=property-assets/Shapoorji%20Pallonji/Images%20%26%20Videos/SPRE%20Kandivali%20-%20Opp%20Doc%20(Rev).pdf" }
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
      { bhk: "3 BHK Exclusive", area: "1320 sq.ft.", price: "₹ 4.35 Cr*", image: "/api/assets/file?path=property-assets/Shapoorji%20Pallonji/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%204.10.36%20PM.jpeg" }
    ],
    isFeatured: true,
    isNewLaunch: true
  },
  {
    id: "proj-uk-realty",
    slug: "uk-realty-western-corridor",
    title: "UK Realty Iconic Residences",
    developer: "UK Realty",
    location: "Western Corridor / Goregaon-Kandivali West",
    region: "Kandivali West",
    subLocation: "Western Corridor",
    bhkOptions: ["1 BHK", "2 BHK"],
    startingPrice: "₹ 1.19 Cr*",
    priceValue: 119,
    carpetArea: "450 - 700+ sq.ft.",
    possessionDate: "December 2027",
    reraId: BROKER_INFO.reraNumber, // A51700030731
    heroImage: "/api/assets/file?path=property-assets/UK%20Reality/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%202.31.14%20PM.jpeg",
    images: [
      "/api/assets/file?path=property-assets/UK%20Reality/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%202.31.14%20PM.jpeg",
      "/api/assets/file?path=property-assets/UK%20Reality/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%202.31.13%20PM.jpeg",
      "/api/assets/file?path=property-assets/UK%20Reality/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%202.31.13%20PM%20(1).jpeg",
      "/api/assets/file?path=property-assets/UK%20Reality/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%202.31.14%20PM%20(1).jpeg"
    ],
    highlights: [
      "Full-depth private decks with panoramic green forest views",
      "Thoughtfully designed 1 & 2 BHK expansive residences",
      "Limited Early Priority EOI Window open",
      "Close to Metro 2A & SV Road arterial corridor"
    ],
    amenities: ["Private Decks", "Rooftop Garden", "Fitness Center", "Co-working Lounge", "24/7 Security"],
    floorPlans: [
      { bhk: "1 BHK Deck Flat", area: "450 sq.ft.", price: "₹ 1.19 Cr*", image: "/api/assets/file?path=property-assets/UK%20Reality/Images%20%26%20Videos/WhatsApp%20Image%202026-08-21%20at%202.31.14%20PM.jpeg" }
    ],
    isFeatured: true,
    isNewLaunch: true
  }
];

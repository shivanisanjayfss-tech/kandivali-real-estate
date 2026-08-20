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

export const KANDIVALI_PROJECTS: Project[] = [
  {
    id: "proj-1",
    slug: "godrej-tranquil-kandivali-east",
    title: "Godrej Tranquil & Reserve",
    developer: "Godrej Properties",
    location: "Lokhandwala Township, Kandivali East",
    region: "Kandivali East",
    subLocation: "Lokhandwala Township",
    bhkOptions: ["1 BHK", "2 BHK", "3 BHK"],
    startingPrice: "₹ 1.15 Cr*",
    priceValue: 115,
    carpetArea: "420 - 950 sq.ft.",
    possessionDate: "December 2026",
    reraId: "P51800000812",
    heroImage: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
    ],
    highlights: [
      "2 Mins from Western Express Highway",
      "Close to Akurli Metro Station (Line 7)",
      "High-rise towers with Sanjay Gandhi National Park views",
      "30+ Lifestyle & Wellness Amenities",
      "Zero Stamp Duty Offer Available"
    ],
    amenities: ["Swimming Pool", "Clubhouse", "Sky Lounge", "Gymnasium", "Kids Play Area", "Squash Court", "EV Charging"],
    floorPlans: [
      { bhk: "1 BHK", area: "420 sq.ft.", price: "₹ 1.15 Cr*", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80" },
      { bhk: "2 BHK Luxury", area: "680 sq.ft.", price: "₹ 1.75 Cr*", image: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=600&q=80" },
      { bhk: "3 BHK Premium", area: "950 sq.ft.", price: "₹ 2.45 Cr*", image: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=600&q=80" }
    ],
    isFeatured: true,
    isNewLaunch: true
  },
  {
    id: "proj-2",
    slug: "ruparel-palacio-kandivali-west",
    title: "Ruparel Palacio & Skydeck",
    developer: "Ruparel Realty",
    location: "Mahavir Nagar, Kandivali West",
    region: "Kandivali West",
    subLocation: "Mahavir Nagar",
    bhkOptions: ["2 BHK", "3 BHK Suite"],
    startingPrice: "₹ 1.65 Cr*",
    priceValue: 165,
    carpetArea: "650 - 1050 sq.ft.",
    possessionDate: "March 2027",
    reraId: "P51800021450",
    heroImage: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80"
    ],
    highlights: [
      "Heart of Mahavir Nagar prime dining & shopping corridor",
      "Walk to Metro Line 2A station",
      "Near Jain Derasar & temples",
      "Skydeck amenities on 40th floor",
      "Flexible 20:80 Payment Plan"
    ],
    amenities: ["Jain Derasar Nearby", "Skydeck Cafe", "Infinity Edge Pool", "Banquet Hall", "Automated Car Parking", "Spa & Sauna"],
    floorPlans: [
      { bhk: "2 BHK Smart", area: "650 sq.ft.", price: "₹ 1.65 Cr*", image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=600&q=80" },
      { bhk: "3 BHK Royal Suite", area: "1050 sq.ft.", price: "₹ 2.75 Cr*", image: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=600&q=80" }
    ],
    isFeatured: true,
    isNewLaunch: true
  },
  {
    id: "proj-3",
    slug: "kalpataru-viento-kandivali-east",
    title: "Kalpataru Viento & Towers",
    developer: "Kalpataru Group",
    location: "Thakur Village, Kandivali East",
    region: "Kandivali East",
    subLocation: "Thakur Village",
    bhkOptions: ["2 BHK", "3 BHK", "4 BHK Duplex"],
    startingPrice: "₹ 1.85 Cr*",
    priceValue: 185,
    carpetArea: "720 - 1400 sq.ft.",
    possessionDate: "June 2026",
    reraId: "P51800019820",
    heroImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
    ],
    highlights: [
      "Located in premier Thakur Village township",
      "Next to Thakur International School & Cinema",
      "Low density ultra-luxury towers",
      "Lavish 15,000 sq.ft. Clubhouse"
    ],
    amenities: ["Grand Clubhouse", "Tennis Court", "Mini Theatre", "Jogging Track", "Senior Citizen Park"],
    floorPlans: [
      { bhk: "2 BHK Grand", area: "720 sq.ft.", price: "₹ 1.85 Cr*", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80" },
      { bhk: "3 BHK Luxury", area: "1080 sq.ft.", price: "₹ 2.85 Cr*", image: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=600&q=80" }
    ],
    isFeatured: true
  },
  {
    id: "proj-4",
    slug: "dosti-orion-kandivali-west",
    title: "Dosti Orion & Planet",
    developer: "Dosti Realty",
    location: "Link Road, Kandivali West",
    region: "Kandivali West",
    subLocation: "Link Road",
    bhkOptions: ["1 BHK", "2 BHK"],
    startingPrice: "₹ 99 Lakhs*",
    priceValue: 99,
    carpetArea: "390 - 620 sq.ft.",
    possessionDate: "December 2027",
    reraId: "P51800033210",
    heroImage: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80"
    ],
    highlights: [
      "Entry price point under ₹ 1 Crore",
      "Direct view of Link Road & D-Mart vicinity",
      "Ideal for young professionals and investors",
      "High rental yields in Kandivali West"
    ],
    amenities: ["Rooftop Garden", "Gym", "Co-working Space", "Multi-tier Security", "Speed Elevators"],
    floorPlans: [
      { bhk: "1 BHK Compact", area: "390 sq.ft.", price: "₹ 99 Lakhs*", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80" },
      { bhk: "2 BHK Value", area: "620 sq.ft.", price: "₹ 1.48 Cr*", image: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=600&q=80" }
    ],
    isNewLaunch: true
  }
];

export const BROKER_INFO = {
  name: "Kandivali Real Estate Hub",
  channelPartnerTitle: "Authorized Channel Partner (RERA Approved)",
  phone: "+91 98198 51973",
  whatsappNumber: "919819851973", // Direct WhatsApp API link for buyer inquiries
  email: "contact@kandivalirealestate.com",
  officeAddress: "Office 304, Business Park, Near Akurli Metro Station, Kandivali East, Mumbai 400101",
  reraNumber: "A518000998877",
};

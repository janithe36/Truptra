import type { Metadata } from "next";

/**
 * Single-file restaurant website configuration & template.
 * To clone this storefront for a real paying restaurant in under 30 minutes:
 *   1. Edit ONLY this file (identity, FSSAI, hours, maps, WhatsApp, menu, party packages).
 *   2. Set NEXT_PUBLIC_DEMO_MODE=false in Vercel env vars to hide the demo ribbon and allow SEO indexing.
 *   3. Replace images under /public/images/ with the restaurant's own licensed photos.
 */

export type DietaryType = "VEG" | "NON_VEG" | "EGG";

export type MenuCategory =
  | "Thali"
  | "Starters"
  | "Paneer & Curries"
  | "Dal"
  | "Breads"
  | "Rice & Biryani"
  | "Chinese"
  | "Beverages"
  | "Desserts";

export interface MenuDish {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  dietary: DietaryType;
  halfPaise?: number;
  fullPaise: number;
  isJain: boolean;
  isSignature?: boolean;
  spiceLevel: "Mild" | "Medium" | "Spicy" | "Sweet";
  allergens: readonly string[];
  soldOut?: boolean;
  image?: string;
}

export interface PartyPackage {
  slug: string;
  title: string;
  shortLabel: string;
  hindiSubtitle: string;
  summary: string;
  minGuests: number;
  maxGuests: number;
  perHeadPaise: number;
  seatingNote: string;
  highlights: readonly string[];
  sampleSpread: readonly string[];
}

export interface RestaurantConfig {
  name: string;
  shortName: string;
  hindiTagline: string;
  englishTagline: string;
  dietaryBadge: string;
  demoMode: boolean;
  poweredBy: {
    label: string;
    saasUrl: string;
  };
  brand: {
    canvas: string;
    surface: string;
    subtle: string;
    primary: string;
    primaryHover: string;
    primarySoft: string;
    marigold: string;
    vegGreen: string;
    ink: string;
    inkMuted: string;
  };
  contact: {
    landmark: string;
    address: string;
    phoneDisplay: string;
    whatsappE164: string;
    email: string;
    fssaiLicense: string;
    gstin: string;
    mapsQueryUrl: string;
  };
  hours: readonly { days: string; time: string }[];
  delivery: {
    minOrderPaise: number;
    deliveryFeePaise: number;
    radiusKm: number;
    samplePincodes: readonly string[];
    paymentDisclosure: string;
  };
  seatingZones: readonly {
    id: string;
    name: string;
    capacity: string;
    note: string;
  }[];
  menuCategories: readonly { id: MenuCategory; label: string }[];
  menuDishes: readonly MenuDish[];
  partyPackages: readonly PartyPackage[];
}

/**
 * Env-driven demo toggle:
 * - Default ("true" / unset): Demo ribbon visible, robots noindex/nofollow + X-Robots-Tag header.
 * - "false" (real client deployment): Demo ribbon hidden and search engine indexing enabled.
 */
export const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE !== "false";

export const demoRobotsMeta: Metadata["robots"] = isDemoMode
  ? { index: false, follow: false }
  : { index: true, follow: true };

export const MENU_CATEGORIES: readonly { id: MenuCategory; label: string }[] = [
  { id: "Thali", label: "Thali" },
  { id: "Starters", label: "Starters" },
  { id: "Paneer & Curries", label: "Paneer & Curries" },
  { id: "Dal", label: "Dal" },
  { id: "Breads", label: "Breads" },
  { id: "Rice & Biryani", label: "Rice & Biryani" },
  { id: "Chinese", label: "Chinese" },
  { id: "Beverages", label: "Beverages" },
  { id: "Desserts", label: "Desserts" },
] as const;

/**
 * 32 authentic pure-veg sample dishes with Half/Full integer-paise pricing (₹1 = 100 paise),
 * FSSAI dietary markers (VEG / NON_VEG / EGG + Jain flag), allergens, and 2 pre-86'd sold-out items.
 */
export const SAMPLE_MENU_DISHES: readonly MenuDish[] = [
  // Thali
  {
    id: "royal-family-thali",
    name: "Zaika Gharwali Thali",
    category: "Thali",
    description:
      "Paneer Makhani, Dal Tadka, seasonal sabzi, jeera rice, 2 butter naan, raita, salad, papad & 1 gulab jamun.",
    dietary: "VEG",
    fullPaise: 24_000,
    isJain: false,
    isSignature: true,
    spiceLevel: "Medium",
    allergens: ["Dairy", "Gluten", "Nuts"],
    image: "/images/thali-spread.jpg",
  },
  {
    id: "classic-veg-thali",
    name: "Everyday Comfort Thali",
    category: "Thali",
    description: "Homestyle dal, mix veg, steamed rice, 3 tawa phulkas, pickle, and boondi raita.",
    dietary: "VEG",
    fullPaise: 15_000,
    isJain: true,
    spiceLevel: "Mild",
    allergens: ["Dairy", "Gluten"],
  },
  {
    id: "jain-utsav-thali",
    name: "Jain Utsav Thali",
    category: "Thali",
    description:
      "Zero onion, garlic, or root vegetables — shahi paneer, yellow dal, jeera rice, 2 tandoori roti, kheer.",
    dietary: "VEG",
    fullPaise: 22_000,
    isJain: true,
    spiceLevel: "Mild",
    allergens: ["Dairy", "Gluten", "Nuts"],
  },

  // Starters
  {
    id: "paneer-tikka",
    name: "Angaara Paneer Tikka",
    category: "Starters",
    description:
      "Cottage cheese cubes marinated in hung curd, Kashmiri chilli & ajwain, roasted over charcoal.",
    dietary: "VEG",
    halfPaise: 16_000,
    fullPaise: 27_000,
    isJain: true,
    isSignature: true,
    spiceLevel: "Medium",
    allergens: ["Dairy"],
    image: "/images/paneer-tikka.jpg",
  },
  {
    id: "hara-bhara-kebab",
    name: "Hara Bhara Kebab",
    category: "Starters",
    description:
      "Crisp spinach, green pea, and roasted chana patties stuffed with lightly spiced cheese.",
    dietary: "VEG",
    halfPaise: 12_000,
    fullPaise: 21_000,
    isJain: false,
    spiceLevel: "Mild",
    allergens: ["Dairy"],
  },
  {
    id: "crispy-corn",
    name: "Masala Crispy Corn",
    category: "Starters",
    description: "Golden sweet corn tossed with cracked pepper, roasted cumin, lime, and fresh coriander.",
    dietary: "VEG",
    fullPaise: 19_000,
    isJain: true,
    spiceLevel: "Medium",
    allergens: [],
  },
  {
    id: "soya-malai-chaap",
    name: "Malai Soya Chaap",
    category: "Starters",
    description: "Tender soya chaap coated in cashew cream, green cardamom, and mild white pepper.",
    dietary: "VEG",
    halfPaise: 14_000,
    fullPaise: 24_000,
    isJain: false,
    spiceLevel: "Mild",
    allergens: ["Soy", "Dairy", "Nuts"],
  },

  // Paneer & Curries
  {
    id: "paneer-makhani",
    name: "Paneer Makhani",
    category: "Paneer & Curries",
    description:
      "Fresh malai paneer simmered in velvety tomato-cashew butter gravy finished with kasuri methi.",
    dietary: "VEG",
    halfPaise: 19_000,
    fullPaise: 32_000,
    isJain: true,
    isSignature: true,
    spiceLevel: "Mild",
    allergens: ["Dairy", "Nuts"],
    image: "/images/paneer-makhani.jpg",
  },
  {
    id: "kadhai-paneer",
    name: "Kadhai Paneer",
    category: "Paneer & Curries",
    description:
      "Wok-tossed paneer, crunchy capsicum, and freshly pounded coriander-red chilli masala.",
    dietary: "VEG",
    halfPaise: 18_500,
    fullPaise: 31_000,
    isJain: false,
    spiceLevel: "Spicy",
    allergens: ["Dairy"],
  },
  {
    id: "palak-paneer",
    name: "Palak Paneer",
    category: "Paneer & Curries",
    description: "Blanched winter spinach purée tempered with cumin and soft paneer cubes.",
    dietary: "VEG",
    halfPaise: 17_000,
    fullPaise: 28_500,
    isJain: true,
    spiceLevel: "Mild",
    allergens: ["Dairy"],
  },
  {
    id: "malai-kofta",
    name: "Kesar Malai Kofta",
    category: "Paneer & Curries",
    description: "Golden paneer-khoya dumplings floating in a saffron-kissed almond gravy.",
    dietary: "VEG",
    halfPaise: 18_000,
    fullPaise: 30_000,
    isJain: false,
    spiceLevel: "Mild",
    allergens: ["Dairy", "Nuts", "Gluten"],
  },
  {
    id: "mix-veg-handi",
    name: "Subz Diwani Handi",
    category: "Paneer & Curries",
    description:
      "Seasonal garden vegetables slow-cooked in a lightly spiced roasted onion-tomato gravy.",
    dietary: "VEG",
    halfPaise: 15_000,
    fullPaise: 25_000,
    isJain: false,
    spiceLevel: "Medium",
    allergens: ["Dairy", "Nuts"],
  },

  // Dal
  {
    id: "dal-makhani",
    name: "Dal Makhani (16-Hour)",
    category: "Dal",
    description: "Whole black urad simmered overnight on gentle embers with white butter and cream.",
    dietary: "VEG",
    halfPaise: 16_500,
    fullPaise: 28_000,
    isJain: false,
    isSignature: true,
    spiceLevel: "Mild",
    allergens: ["Dairy"],
    image: "/images/dal-makhani.jpg",
  },
  {
    id: "dal-tadka",
    name: "Dal Tadka (Desi Ghee)",
    category: "Dal",
    description:
      "Yellow toor dal finished with sizzling cow ghee, cumin, whole red chilli, and coriander.",
    dietary: "VEG",
    halfPaise: 10_000,
    fullPaise: 17_000,
    isJain: true,
    spiceLevel: "Medium",
    allergens: ["Dairy"],
  },
  {
    id: "dal-palak",
    name: "Dal Palak Lahsooni",
    category: "Dal",
    description: "Homestyle yellow lentils folded with fresh chopped spinach and browned garlic tadka.",
    dietary: "VEG",
    halfPaise: 11_000,
    fullPaise: 18_500,
    isJain: false,
    spiceLevel: "Medium",
    allergens: ["Dairy"],
  },

  // Breads
  {
    id: "garlic-naan",
    name: "Butter Garlic Naan",
    category: "Breads",
    description:
      "Clay-oven leavened flatbread brushed with melted butter, roasted garlic, and cilantro.",
    dietary: "VEG",
    fullPaise: 7_000,
    isJain: false,
    spiceLevel: "Mild",
    allergens: ["Gluten", "Dairy"],
  },
  {
    id: "butter-naan",
    name: "Butter Naan",
    category: "Breads",
    description: "Soft, blistered tandoori naan glazed with warm salted butter.",
    dietary: "VEG",
    fullPaise: 5_500,
    isJain: true,
    spiceLevel: "Mild",
    allergens: ["Gluten", "Dairy"],
  },
  {
    id: "tandoori-roti",
    name: "Tandoori Roti (Whole Wheat)",
    category: "Breads",
    description: "100% atta roti crisped on the tandoor wall — plain or lightly buttered.",
    dietary: "VEG",
    fullPaise: 3_500,
    isJain: true,
    spiceLevel: "Mild",
    allergens: ["Gluten"],
  },
  {
    id: "laccha-paratha",
    name: "Laccha Paratha",
    category: "Breads",
    description: "Flaky multi-layered whole-wheat paratha roasted golden with ghee.",
    dietary: "VEG",
    fullPaise: 6_500,
    isJain: true,
    spiceLevel: "Mild",
    allergens: ["Gluten", "Dairy"],
  },
  {
    id: "aloo-kulcha",
    name: "Amritsari Aloo Kulcha",
    category: "Breads",
    description:
      "Crisp tandoor kulcha stuffed with spiced potato, coriander seeds, and green chilli.",
    dietary: "VEG",
    fullPaise: 9_500,
    isJain: false,
    spiceLevel: "Medium",
    allergens: ["Gluten", "Dairy"],
  },

  // Rice & Biryani
  {
    id: "veg-biryani",
    name: "Veg Hyderabadi Dum Biryani",
    category: "Rice & Biryani",
    description:
      "Aged basmati layered with saffron, mint, crisp birista, and spiced vegetables inside a clay matka.",
    dietary: "VEG",
    halfPaise: 15_000,
    fullPaise: 26_000,
    isJain: false,
    isSignature: true,
    spiceLevel: "Medium",
    allergens: ["Dairy", "Nuts"],
    image: "/images/veg-biryani.jpg",
  },
  {
    id: "jeera-rice",
    name: "Jeera Rice (Basmati)",
    category: "Rice & Biryani",
    description: "Fluffy long-grain basmati tossed with crackling cumin seeds and cow ghee.",
    dietary: "VEG",
    halfPaise: 9_000,
    fullPaise: 15_000,
    isJain: true,
    spiceLevel: "Mild",
    allergens: ["Dairy"],
  },
  {
    id: "kashmiri-pulao",
    name: "Kashmiri Dry-Fruit Pulao",
    category: "Rice & Biryani",
    description: "Fragrant mildly sweet pulao topped with golden raisins, almonds, and saffron.",
    dietary: "VEG",
    fullPaise: 22_000,
    isJain: true,
    spiceLevel: "Sweet",
    allergens: ["Dairy", "Nuts"],
    soldOut: true,
  },

  // Chinese
  {
    id: "veg-manchurian",
    name: "Veg Manchurian (Gravy / Dry)",
    category: "Chinese",
    description: "Crisp garden-veg dumplings glazed in ginger, garlic, soy, and spring onion sauce.",
    dietary: "VEG",
    halfPaise: 12_000,
    fullPaise: 20_000,
    isJain: false,
    spiceLevel: "Medium",
    allergens: ["Soy", "Gluten"],
  },
  {
    id: "hakka-noodles",
    name: "Street-Style Veg Hakka Noodles",
    category: "Chinese",
    description:
      "Smoky wok-tossed noodles with julienned cabbage, carrots, peppers, and cracked pepper.",
    dietary: "VEG",
    fullPaise: 19_000,
    isJain: false,
    spiceLevel: "Medium",
    allergens: ["Gluten", "Soy"],
  },
  {
    id: "chilli-paneer",
    name: "Chilli Paneer Dry",
    category: "Chinese",
    description: "Crispy paneer batons tossed with bell peppers, green chillies, and tangy dark soy.",
    dietary: "VEG",
    fullPaise: 26_000,
    isJain: false,
    spiceLevel: "Spicy",
    allergens: ["Dairy", "Soy", "Gluten"],
  },

  // Beverages
  {
    id: "mango-lassi",
    name: "Alphonso Mango Lassi",
    category: "Beverages",
    description:
      "Thick chilled churned curd blended with ripe mango pulp, saffron strands, and pistachio.",
    dietary: "VEG",
    fullPaise: 12_000,
    isJain: true,
    isSignature: true,
    spiceLevel: "Sweet",
    allergens: ["Dairy", "Nuts"],
    image: "/images/lassi-gulab-jamun.jpg",
  },
  {
    id: "masala-chaas",
    name: "Spiced Mint Chaas",
    category: "Beverages",
    description:
      "Refreshing buttermilk whisked with roasted jeera, black salt, ginger, and fresh pudina.",
    dietary: "VEG",
    fullPaise: 6_500,
    isJain: true,
    spiceLevel: "Mild",
    allergens: ["Dairy"],
  },
  {
    id: "masala-chai",
    name: "Kulhad Masala Chai",
    category: "Beverages",
    description: "Hand-pounded cardamom, ginger, and Assam CTC boiled slowly and poured piping hot.",
    dietary: "VEG",
    fullPaise: 6_000,
    isJain: true,
    spiceLevel: "Mild",
    allergens: ["Dairy"],
  },

  // Desserts
  {
    id: "gulab-jamun",
    name: "Warm Gulab Jamun (2 pcs)",
    category: "Desserts",
    description: "Soft khoya dumplings soaked in rose-cardamom sugar syrup, served warm.",
    dietary: "VEG",
    fullPaise: 8_000,
    isJain: true,
    spiceLevel: "Sweet",
    allergens: ["Dairy", "Gluten"],
  },
  {
    id: "kesar-rasmalai",
    name: "Kesar Rasmalai (2 pcs)",
    category: "Desserts",
    description: "Delicate chhena patties steeped in chilled saffron-badam milk.",
    dietary: "VEG",
    fullPaise: 13_000,
    isJain: true,
    spiceLevel: "Sweet",
    allergens: ["Dairy", "Nuts"],
    soldOut: true,
  },
  {
    id: "shahi-tukda",
    name: "Shahi Tukda with Rabri",
    category: "Desserts",
    description:
      "Ghee-toasted saffron bread layered under thick slow-reduced malai rabri and pistachios.",
    dietary: "VEG",
    fullPaise: 14_500,
    isJain: true,
    spiceLevel: "Sweet",
    allergens: ["Dairy", "Gluten", "Nuts"],
  },
] as const;

export const SIGNATURE_DISHES = SAMPLE_MENU_DISHES.filter((d) => d.isSignature);

/**
 * 6 dedicated occasion/party packages with transparent per-head integer-paise pricing.
 */
export const PARTY_PACKAGES: readonly PartyPackage[] = [
  {
    slug: "birthday-parties",
    title: "Birthday Parties",
    shortLabel: "Birthdays",
    hindiSubtitle: "जन्मदिन का जश्न, परिवार के साथ",
    summary:
      "Dedicated decorated corner, kid-friendly mild starters, cake-cutting table, and flexible per-head pure-veg spread.",
    minGuests: 12,
    maxGuests: 60,
    perHeadPaise: 35_000,
    seatingNote: "AC Family Hall or Twinkling Garden Deck",
    highlights: [
      "Complimentary cake-cutting counter setup (sample demo perk)",
      "Mild kids' platter option (Crispy Corn, Hakka Noodles, Butter Naan)",
      "Separate Jain dishes prepared on request",
    ],
    sampleSpread: [
      "Welcome Drink: Spiced Mint Chaas or Fresh Lime",
      "2 Starters: Paneer Tikka & Hara Bhara Kebab",
      "2 Mains: Paneer Makhani & Dal Makhani",
      "Assorted Breads, Jeera Rice, Boondi Raita & Warm Gulab Jamun",
    ],
  },
  {
    slug: "kitty-parties",
    title: "Kitty Parties",
    shortLabel: "Kitty Parties",
    hindiSubtitle: "गपशप, चाय और मजेदार दोपहर",
    summary:
      "Relaxed weekday afternoon slots (12:30 PM – 4:30 PM) with hot starters, kulhad chai, and crisp mocktails.",
    minGuests: 10,
    maxGuests: 35,
    perHeadPaise: 29_900,
    seatingNote: "Quiet AC Family Hall section",
    highlights: [
      "Dedicated table service for uninterrupted afternoon games",
      "Freshly brewed Kulhad Masala Chai round included",
      "Optional Jain & less-oil preparation across every course",
    ],
    sampleSpread: [
      "Chai or Mango Lassi Round",
      "Crispy Corn, Veg Manchurian & Hara Bhara Kebab",
      "Mini Comfort Thali or Hakka Noodles Combo",
      "Warm Gulab Jamun or Shahi Tukda Bite",
    ],
  },
  {
    slug: "family-get-togethers",
    title: "Family Get-Togethers",
    shortLabel: "Family Dinners",
    hindiSubtitle: "दादी से बच्चों तक, सबकी पसंद",
    summary:
      "Warm ground-floor seating for elders, generous thalis and handis served family-style, and zero rush.",
    minGuests: 10,
    maxGuests: 50,
    perHeadPaise: 32_000,
    seatingNote: "Step-free Ground Floor or AC Family Hall",
    highlights: [
      "Easy ground-floor access for grandparents and strollers",
      "Simultaneous serving of mild, spicy, and strict Jain courses",
      "Transparent per-head estimate — zero surprise service charge",
    ],
    sampleSpread: [
      "Classic Masala Chaas & Fresh Salad",
      "Angaara Paneer Tikka & Crispy Corn",
      "Paneer Makhani, Kadhai Paneer, Dal Makhani & Seasonal Sabzi",
      "Garlic Naan, Tandoori Roti, Veg Biryani & Gulab Jamun",
    ],
  },
  {
    slug: "friends-get-togethers",
    title: "Friends' Get-Togethers",
    shortLabel: "Friends Night",
    hindiSubtitle: "यारों वाली महफ़िल और तंदूरी स्नैक्स",
    summary:
      "Generous tandoori platters, Indo-Chinese crowd-pleasers, and twinkling outdoor deck seating for reunions.",
    minGuests: 8,
    maxGuests: 32,
    perHeadPaise: 34_000,
    seatingNote: "Twinkling Garden Deck (evening slots)",
    highlights: [
      "Platter-heavy starter rounds before main course",
      "Clean equal split-bill summary at checkout",
      "Late evening Fri–Sun slots up to 11:30 PM (sample hours)",
    ],
    sampleSpread: [
      "Paneer Tikka, Malai Soya Chaap & Chilli Paneer Dry",
      "Hakka Noodles & Veg Manchurian",
      "Dal Makhani, Kadhai Paneer & Butter Garlic Naan",
      "Alphonso Mango Lassi & Warm Gulab Jamun",
    ],
  },
  {
    slug: "team-lunches",
    title: "Office Team Lunches",
    shortLabel: "Team Lunches",
    hindiSubtitle: "जल्दी, साफ़ और बजट में लंच",
    summary:
      "Punctual weekday lunch seating with predictable per-head GST billing for office teams and project celebrations.",
    minGuests: 10,
    maxGuests: 60,
    perHeadPaise: 26_000,
    seatingNote: "AC Family Hall (12:30 PM – 3:00 PM)",
    highlights: [
      "Pre-agreed menu avoids long ordering wait during lunch hour",
      "Clear 5% GST invoice preview (CGST 2.5% + SGST 2.5%)",
      "Mix of Everyday Thalis or plated sharing spreads",
    ],
    sampleSpread: [
      "Welcome Fresh Lime or Spiced Chaas",
      "1 Starter: Hara Bhara Kebab or Crispy Corn",
      "Paneer Makhani, Dal Tadka, Mix Veg & Jeera Rice",
      "Assorted Breads, Raita & 1 Gulab Jamun",
    ],
  },
  {
    slug: "farewell-parties",
    title: "Farewell Parties",
    shortLabel: "Farewells",
    hindiSubtitle: "खूबसूरत यादों के लिए आख़िरी दावत",
    summary:
      "Hearty group dining for college batches, hostel friends, and departing colleagues without intimidating club minimums.",
    minGuests: 12,
    maxGuests: 55,
    perHeadPaise: 31_000,
    seatingNote: "Garden Deck or Reserved AC Zone",
    highlights: [
      "Group photo corner with warm fairy-light backdrop",
      "Transparent per-head INR pricing from the start",
      "Flexible arrival window with warm starters ready on cue",
    ],
    sampleSpread: [
      "Mango Lassi or Masala Chaas",
      "Paneer Tikka & Veg Manchurian Dry",
      "Paneer Makhani, Dal Makhani & Veg Hyderabadi Dum Biryani",
      "Butter Naan, Roti & Warm Gulab Jamun",
    ],
  },
] as const;

export const restaurantConfig: RestaurantConfig = {
  name: "Zaika Spice Kitchen",
  shortName: "Zaika",
  hindiTagline: "देसी स्वाद, अपनों का साथ",
  englishTagline: "Wholesome 100% pure-veg family dining, made fresh to order.",
  dietaryBadge: "100% Pure Veg · Family Dining",
  demoMode: isDemoMode,
  poweredBy: {
    label: "Ziyavo",
    saasUrl:
      process.env.NEXT_PUBLIC_ZIYAVO_SAAS_URL ||
      "https://ziyavo.vercel.app/for-restaurants?ref=demo-footer",
  },
  brand: {
    canvas: "#FFFBF5",
    surface: "#FFFFFF",
    subtle: "#F7F1E8",
    primary: "#B84214",
    primaryHover: "#95340F",
    primarySoft: "#FFF0E6",
    marigold: "#D97706",
    vegGreen: "#15803D",
    ink: "#1C1917",
    inkMuted: "#57534E",
  },
  contact: {
    landmark: "Near Central Park (Demo Locality)",
    address: "Sample Plot 14, Near Central Park, Pune — Demo Showcase Address Only",
    phoneDisplay: "+91 00000 00000 (Sample)",
    whatsappE164: process.env.NEXT_PUBLIC_RESTAURANT_WHATSAPP_E164 || "",
    email: "Configured on live client launch",
    fssaiLicense: "12345678901234",
    gstin: "Sample GSTIN (Configured on launch)",
    mapsQueryUrl: process.env.NEXT_PUBLIC_RESTAURANT_MAPS_URL || "",
  },
  hours: [
    { days: "Mon – Thu", time: "12:00 PM – 10:30 PM" },
    { days: "Fri – Sun", time: "12:00 PM – 11:30 PM" },
    { days: "Afternoon Chai & Snacks", time: "4:00 PM – 7:00 PM" },
  ],
  delivery: {
    minOrderPaise: 25_000,
    deliveryFeePaise: 0,
    radiusKm: 5,
    samplePincodes: [
      "411001",
      "411004",
      "411007",
      "411014",
      "411045",
      "226010",
      "226028",
      "560001",
      "560034",
    ],
    paymentDisclosure:
      "Zero online payment collection in demo mode. Real restaurants using this pattern offer Pay at Counter for Pickup and Cash on Delivery (or Razorpay UPI in Phase 2+).",
  },
  seatingZones: [
    {
      id: "ac-hall",
      name: "AC Family Dining Hall",
      capacity: "Up to 48 guests",
      note: "Spacious booths for Dadi to the youngest grandchild with comfortable family seating.",
    },
    {
      id: "garden-deck",
      name: "Twinkling Garden Deck",
      capacity: "Up to 32 guests",
      note: "Open-air evening seating with fairy lights and terracotta planters — ideal for birthdays and dinners.",
    },
    {
      id: "ground-floor",
      name: "Senior-Friendly Ground Floor",
      capacity: "20 easy-access seats",
      note: "Step-free ground-floor tables right beside the main entrance for elders and strollers.",
    },
  ],
  menuCategories: MENU_CATEGORIES,
  menuDishes: SAMPLE_MENU_DISHES,
  partyPackages: PARTY_PACKAGES,
};

export function getPartyBySlug(slug: string): PartyPackage | undefined {
  return restaurantConfig.partyPackages.find((p) => p.slug === slug);
}

/**
 * Returns a valid WhatsApp handoff URL only when a real E.164 number is configured.
 * Prevents dead/broken `https://wa.me/` links in unconfigured demo deployments.
 */
export function buildWhatsAppHref(message: string): string | null {
  const digits = restaurantConfig.contact.whatsappE164.replace(/\D/g, "");
  if (digits.length < 10) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export default restaurantConfig;

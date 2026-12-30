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

export interface MenuDish {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  halfPaise?: number;
  fullPaise: number;
  isJain: boolean;
  isSignature?: boolean;
  spiceLevel: "Mild" | "Medium" | "Spicy" | "Sweet";
  allergens: readonly string[];
  soldOut?: boolean;
  image?: string;
}

/**
 * 32 authentic pure-veg sample dishes with Half/Full integer-paise pricing, Jain flags,
 * allergen chips, and 2 pre-86'd sold-out items demonstrating POS menu sync.
 */
export const SAMPLE_MENU_DISHES: readonly MenuDish[] = [
  // Thali
  {
    id: "royal-family-thali",
    name: "Zaika Gharwali Thali",
    category: "Thali",
    description: "Paneer Makhani, Dal Tadka, seasonal sabzi, jeera rice, 2 butter naan, raita, salad, papad & 1 gulab jamun.",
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
    fullPaise: 15_000,
    isJain: true,
    spiceLevel: "Mild",
    allergens: ["Dairy", "Gluten"],
  },
  {
    id: "jain-utsav-thali",
    name: "Jain Utsav Thali",
    category: "Thali",
    description: "Zero onion, garlic, or root vegetables — shahi paneer, yellow dal, jeera rice, 2 tandoori roti, kheer.",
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
    description: "Cottage cheese cubes marinated in hung curd, Kashmiri chilli & ajwain, roasted over charcoal.",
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
    description: "Crisp spinach, green pea, and roasted chana patties stuffed with lightly spiced cheese.",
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
    description: "Fresh malai paneer simmered in velvety tomato-cashew butter gravy finished with kasuri methi.",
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
    description: "Wok-tossed paneer, crunchy capsicum, and freshly pounded coriander-red chilli masala.",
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
    description: "Seasonal garden vegetables slow-cooked in a lightly spiced roasted onion-tomato gravy.",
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
    description: "Yellow toor dal finished with sizzling cow ghee, cumin, whole red chilli, and coriander.",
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
    description: "Clay-oven leavened flatbread brushed with melted butter, roasted garlic, and cilantro.",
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
    fullPaise: 6_500,
    isJain: true,
    spiceLevel: "Mild",
    allergens: ["Gluten", "Dairy"],
  },
  {
    id: "aloo-kulcha",
    name: "Amritsari Aloo Kulcha",
    category: "Breads",
    description: "Crisp tandoor kulcha stuffed with spiced potato, coriander seeds, and green chilli.",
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
    description: "Aged basmati layered with saffron, mint, crisp birista, and spiced vegetables inside a clay matka.",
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
    description: "Smoky wok-tossed noodles with julienned cabbage, carrots, peppers, and cracked pepper.",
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
    description: "Thick chilled churned curd blended with ripe mango pulp, saffron strands, and pistachio.",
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
    description: "Refreshing buttermilk whisked with roasted jeera, black salt, ginger, and fresh pudina.",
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
    description: "Ghee-toasted saffron bread layered under thick slow-reduced malai rabri and pistachios.",
    fullPaise: 14_500,
    isJain: true,
    spiceLevel: "Sweet",
    allergens: ["Dairy", "Gluten", "Nuts"],
  },
] as const;

export const SIGNATURE_DISHES = SAMPLE_MENU_DISHES.filter((d) => d.isSignature);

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

/**
 * 6 dedicated occasion pages modeled on Desi Dera Pure Veg's group-dining playbook
 * and OPTIONAL_RESTAURANT_DEMO_WEBSITE_SPEC.md. Sample demo pricing in integer paise.
 */
export const PARTY_PACKAGES: readonly PartyPackage[] = [
  {
    slug: "birthday-parties",
    title: "Birthday Parties",
    shortLabel: "Birthdays",
    hindiSubtitle: "जन्मदिन का जश्न, परिवार के साथ",
    summary: "Dedicated decorated corner, kid-friendly mild starters, cake-cutting table, and flexible per-head pure-veg spread.",
    minGuests: 12,
    maxGuests: 60,
    perHeadPaise: 35_000, // ₹350 / head sample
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
    summary: "Relaxed weekday afternoon slots (12:30 PM – 4:30 PM) with hot starters, kulhad chai, and crisp mocktails.",
    minGuests: 10,
    maxGuests: 35,
    perHeadPaise: 29_900, // ₹299 / head sample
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
    summary: "Warm ground-floor seating for elders, generous thalis and handis served family-style, and zero rush.",
    minGuests: 10,
    maxGuests: 50,
    perHeadPaise: 32_000, // ₹320 / head sample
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
    summary: "Generous tandoori platters, Indo-Chinese crowd-pleasers, and twinkling outdoor deck seating for reunions.",
    minGuests: 8,
    maxGuests: 32,
    perHeadPaise: 34_000, // ₹340 / head sample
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
    summary: "Punctual weekday lunch seating with predictable per-head GST billing for office teams and project celebrations.",
    minGuests: 10,
    maxGuests: 60,
    perHeadPaise: 26_000, // ₹260 / head sample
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
    summary: "Hearty group dining for college batches, hostel friends, and departing colleagues without intimidating club minimums.",
    minGuests: 12,
    maxGuests: 55,
    perHeadPaise: 31_000, // ₹310 / head sample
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

export function getPartyBySlug(slug: string): PartyPackage | undefined {
  return PARTY_PACKAGES.find((p) => p.slug === slug);
}

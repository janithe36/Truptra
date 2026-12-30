import type { BadgeVariant } from "@/components/ui/Badge";
import type { DietaryType } from "@/components/ui/DietaryMarker";
import { rupeesToPaise } from "@/lib/money";

export type DemoStation = "TANDOOR" | "CURRY" | "DRINKS";
export type DemoMenuCategory = "Starters" | "Mains" | "Breads" | "Drinks";
export type DemoTabId =
  | "pos"
  | "floor"
  | "qr"
  | "kds"
  | "waiter"
  | "analytics"
  | "crm"
  | "inventory";

export type TableStatus =
  | "AVAILABLE"
  | "BROWSING"
  | "NEW_ORDER"
  | "COOKING"
  | "EATING"
  | "NEEDS_HELP"
  | "BILL_DUE"
  | "CLEANING";

export type KdsTicketStatus = "NEW" | "COOKING" | "READY" | "BUMPED";
export type FloorZone = "Main Hall" | "Garden Deck";

export interface DemoMenuItem {
  id: string;
  name: string;
  category: DemoMenuCategory;
  station: DemoStation;
  dietary: DietaryType;
  isJain: boolean;
  halfPaise?: number;
  fullPaise: number;
  spiceLevel: "Mild" | "Medium" | "Spicy" | "Sweet";
  allergens: readonly string[];
  soldOut: boolean;
  description: string;
}

export interface DemoLineItem {
  id: string;
  dishId: string;
  name: string;
  station: DemoStation;
  unitPricePaise: number;
  quantity: number;
  modifiers?: string[];
  allergenTag?: string;
}

export interface DemoTable {
  id: string;
  label: string;
  zone: FloorZone;
  seats: number;
  guests: number;
  status: TableStatus;
  elapsedMinutes: number;
  items: DemoLineItem[];
  helpNote?: string;
}

export interface KdsTicket {
  id: string;
  orderRef: string;
  tableId: string;
  station: DemoStation;
  status: KdsTicketStatus;
  elapsedSeconds: number;
  items: Array<{
    dishId: string;
    name: string;
    quantity: number;
    modifiers: string[];
    allergenTag?: string;
  }>;
}

export interface QrOrderRecord {
  id: string;
  tableId: string;
  source: "QR" | "WAITER";
  status: "PENDING_APPROVAL" | "ORDERED" | "COOKING" | "READY";
  createdAtLabel: string;
  items: DemoLineItem[];
  totalPaise: number;
}

export interface WaiterAlert {
  id: string;
  tableId: string;
  type: "WATER" | "WAITER" | "BILL" | "PICKUP" | "APPROVAL";
  message: string;
  ageLabel: string;
  resolved: boolean;
  orderId?: string;
}

export interface AuditLogEntry {
  id: string;
  time: string;
  tableId: string;
  action: string;
  reason: string;
  amountPaise: number;
  staff: string;
}

export interface SettledReceipt {
  invoiceNumber: string;
  tableLabel: string;
  gstMode: "standalone-5" | "hotel-18";
  items: DemoLineItem[];
  grossSubtotalPaise: number;
  discountPercent: number;
  discountPaise: number;
  discountReason?: string;
  taxableSubtotalPaise: number;
  cgstPaise: number;
  sgstPaise: number;
  tipPaise: number;
  grandTotalPaise: number;
  splitLabel: string;
  tenders: Array<{ method: "UPI" | "CASH" | "CARD"; amountPaise: number }>;
  settledAt: string;
}

export interface CrmGuest {
  id: string;
  name: string;
  visits: number;
  lifetimeSpendPaise: number;
  favoriteDish: string;
  points: number;
  consentStatus: "OPTED_IN" | "TRANSACTIONAL_ONLY" | "STOP_OPT_OUT";
  consentTimestamp: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  abcClass: "A" | "B" | "C";
  unit: "g" | "ml";
  currentQty: number;
  parQty: number;
  unitCostLabel: string;
  varianceAlert?: string;
}

export interface DemoAnalytics {
  activeTablesCount: number;
  ordersToday: number;
  netSalesPaise: number;
  upiSharePercent: number;
  cardSharePercent: number;
  cashSharePercent: number;
  hourlyRevenuePaise: Array<{ hour: string; amountPaise: number }>;
  topDishes: Array<{ name: string; count: number }>;
  auditLog: AuditLogEntry[];
}

export interface DemoModuleMeta {
  id: DemoTabId;
  tabLabel: string;
  title: string;
  readinessLabel: string;
  readinessVariant: BadgeVariant;
  bullets: readonly string[];
}

export const DEMO_MODULES_META: readonly DemoModuleMeta[] = [
  {
    id: "pos",
    tabLabel: "1. POS Billing",
    title: "Counter POS & GST Billing",
    readinessLabel: "Core MVP · Phase 1",
    readinessVariant: "mvp-dev",
    bullets: [
      "Switch 5% standalone (2.5% + 2.5%) vs 18% hotel GST in integer paise",
      "Discounts >10% open Manager PIN modal (sample PIN: 1234)",
      "Settling a bill previews INV-2627-000214 and updates Analytics live",
    ],
  },
  {
    id: "floor",
    tabLabel: "2. Floor Map",
    title: "Live Table Floor Map",
    readinessLabel: "Core MVP · Phase 1",
    readinessVariant: "mvp-dev",
    bullets: [
      "Main Hall & Garden Deck with 10 tables (T1–T10) & explicit text statuses",
      "Click pulsing red T5 · NEEDS HELP to open the Action Drawer",
      "Resolve Water Call, Send to Kitchen, Transfer T5 → T8, or Mark Clean",
    ],
  },
  {
    id: "qr",
    tabLabel: "3. QR Ordering",
    title: "Optional Zero-Login QR Ordering",
    readinessLabel: "Core MVP · Phase 1",
    readinessVariant: "mvp-dev",
    bullets: [
      "No forced phone login to view menus or place Table 05 orders",
      "Customize Half/Full, Spice, No Onion (₹0), Extra Butter (+₹30)",
      "Orders fire straight to KDS & Floor Map; KDS 86 disables dishes live",
    ],
  },
  {
    id: "kds",
    tabLabel: "4. Kitchen KDS",
    title: "Dark-Mode Station KDS",
    readinessLabel: "Core MVP · Phase 1",
    readinessVariant: "dark-info",
    bullets: [
      "High-contrast #0C0D10 kitchen monitor with station splits",
      "52px buttons: Start Cooking → Mark Ready → Bump (+ 10s Recall)",
      "86 Sold Out toggle immediately disables items inside QR Ordering",
    ],
  },
  {
    id: "waiter",
    tabLabel: "5. Waiter App",
    title: "One-Handed Waiter Companion",
    readinessLabel: "Core MVP · Phase 1",
    readinessVariant: "mvp-dev",
    bullets: [
      "Pinned live alerts strip for Water Requested & Curry Ready pickups",
      "3-tap manual order entry for non-QR guests (e.g., T2 Chai + Samosa)",
      "Optional Staff Approval Gate holds QR orders for captain review",
    ],
  },
  {
    id: "analytics",
    tabLabel: "6. Analytics",
    title: "Owner Live Overview & Deep Analytics",
    readinessLabel: "Core MVP Today · Phase 2 Deep",
    readinessVariant: "planned",
    bullets: [
      "Today's Live KPI strip updates automatically when POS settles bills",
      "Toggle Today vs Sample 7-Day View (Phase 2 Planned)",
      "Inspect Void/Discount audit log & GSTR-1 CSV column preview",
    ],
  },
  {
    id: "crm",
    tabLabel: "7. CRM & Loyalty",
    title: "Customer CRM, Consent & Loyalty",
    readinessLabel: "Planned · Phase 2",
    readinessVariant: "planned",
    bullets: [
      "100% restaurant-owned guest profiles with DPDP consent timestamps",
      "Aman S. points ring (160/200 pts → Free Mango Lassi reward)",
      "WhatsApp Win-Back preview (Phase 3) with exact Meta India rates",
    ],
  },
  {
    id: "inventory",
    tabLabel: "8. Inventory",
    title: "Recipe Inventory & Cost Variance",
    readinessLabel: "Roadmap · Phase 4 Preview",
    readinessVariant: "roadmap",
    bullets: [
      "ABC-classified staples with par levels and low-stock flags",
      "Simulate 1× Paneer Makhani deduction (200g Paneer, 80g Puree, 25g Butter)",
      "Candidly marked Phase 4 Roadmap so ERP buyers aren't misled",
    ],
  },
] as const;

export const EXCLUSIONS = [
  { id: "no-onion", label: "No Onion", pricePaise: 0 },
  { id: "no-garlic", label: "No Garlic", pricePaise: 0 },
  { id: "less-spicy", label: "Less Spicy", pricePaise: 0 },
] as const;

export const ADDONS = [
  { id: "extra-butter", label: "Extra Butter", pricePaise: rupeesToPaise(30) },
  { id: "extra-cream", label: "Extra Cream", pricePaise: rupeesToPaise(25) },
] as const;

export const DEMO_SAMPLE_OUTLET = {
  name: "Zaika Spice Kitchen",
  subtitle: "Sample Demo Outlet — Fictional Data Only",
  gstin: "27AAFCZ0000A1Z5 (Sample)",
  fssai: "11526000000000 (Sample)",
  wifiSsid: "Zaika_Guest_5G",
  wifiCode: "BharPet@2026",
  waiterName: "Rahul",
} as const;

export const DEMO_RECIPE_PANEER_MAKHANI = [
  { ingredientId: "inv-paneer", name: "Fresh Malai Paneer", qty: 200, unit: "g" },
  { ingredientId: "inv-puree", name: "Tomato Puree", qty: 80, unit: "g" },
  { ingredientId: "inv-butter", name: "Amul Butter", qty: 25, unit: "g" },
  { ingredientId: "inv-cream", name: "Fresh Cream", qty: 30, unit: "ml" },
] as const;

export interface DemoStateData {
  menu: DemoMenuItem[];
  tables: DemoTable[];
  kdsTickets: KdsTicket[];
  qrOrders: QrOrderRecord[];
  waiterAlerts: WaiterAlert[];
  analytics: DemoAnalytics;
  crmGuests: CrmGuest[];
  inventory: InventoryItem[];
  approvalGateEnabled: boolean;
  nextInvoiceSeq: number;
  lastSettledReceipt: SettledReceipt | null;
  simulatedDeductionCount: number;
}

export function createInitialDemoState(): DemoStateData {
  return {
    menu: [
      {
        id: "paneer-tikka",
        name: "Paneer Tikka",
        category: "Starters",
        station: "TANDOOR",
        dietary: "VEG",
        isJain: true,
        halfPaise: rupeesToPaise(180),
        fullPaise: rupeesToPaise(270),
        spiceLevel: "Medium",
        allergens: ["Dairy"],
        soldOut: false,
        description: "Charcoal-roasted cottage cheese with mint chutney.",
      },
      {
        id: "samosa",
        name: "Samosa",
        category: "Starters",
        station: "TANDOOR",
        dietary: "VEG",
        isJain: false,
        fullPaise: rupeesToPaise(60),
        spiceLevel: "Medium",
        allergens: ["Gluten"],
        soldOut: false,
        description: "Crisp spiced potato pastry served with tamarind dip.",
      },
      {
        id: "chicken-tikka",
        name: "Chicken Tikka",
        category: "Starters",
        station: "TANDOOR",
        dietary: "NON_VEG",
        isJain: false,
        halfPaise: rupeesToPaise(210),
        fullPaise: rupeesToPaise(320),
        spiceLevel: "Spicy",
        allergens: ["Dairy"],
        soldOut: false,
        description: "Smoky clay-oven chicken skewers (demonstrates FSSAI NON_VEG badge).",
      },
      {
        id: "paneer-makhani",
        name: "Paneer Makhani",
        category: "Mains",
        station: "CURRY",
        dietary: "VEG",
        isJain: true,
        halfPaise: rupeesToPaise(220),
        fullPaise: rupeesToPaise(320),
        spiceLevel: "Mild",
        allergens: ["Dairy", "Nuts"],
        soldOut: false,
        description: "Velvety tomato-cashew butter gravy with soft malai paneer.",
      },
      {
        id: "dal-makhani",
        name: "Dal Makhani",
        category: "Mains",
        station: "CURRY",
        dietary: "VEG",
        isJain: false,
        halfPaise: rupeesToPaise(190),
        fullPaise: rupeesToPaise(280),
        spiceLevel: "Mild",
        allergens: ["Dairy"],
        soldOut: false,
        description: "Slow-simmered black lentils finished with butter & cream.",
      },
      {
        id: "veg-biryani",
        name: "Veg Biryani",
        category: "Mains",
        station: "CURRY",
        dietary: "VEG",
        isJain: false,
        halfPaise: rupeesToPaise(180),
        fullPaise: rupeesToPaise(260),
        spiceLevel: "Medium",
        allergens: ["Dairy", "Nuts"],
        soldOut: false,
        description: "Fragrant saffron basmati layered with vegetables & raita.",
      },
      {
        id: "gulab-jamun",
        name: "Gulab Jamun",
        category: "Mains",
        station: "DRINKS",
        dietary: "VEG",
        isJain: true,
        fullPaise: rupeesToPaise(80),
        spiceLevel: "Sweet",
        allergens: ["Dairy", "Gluten"],
        soldOut: false,
        description: "Warm khoya dumplings soaked in cardamom syrup (Dessert).",
      },
      {
        id: "kesar-rasmalai",
        name: "Kesar Rasmalai",
        category: "Mains",
        station: "DRINKS",
        dietary: "VEG",
        isJain: true,
        fullPaise: rupeesToPaise(130),
        spiceLevel: "Sweet",
        allergens: ["Dairy", "Nuts"],
        soldOut: true,
        description: "Pre-86'd sample dessert demonstrating live stock sync.",
      },
      {
        id: "garlic-naan",
        name: "Garlic Naan",
        category: "Breads",
        station: "TANDOOR",
        dietary: "VEG",
        isJain: false,
        fullPaise: rupeesToPaise(70),
        spiceLevel: "Mild",
        allergens: ["Gluten", "Dairy"],
        soldOut: false,
        description: "Blistered tandoor naan brushed with garlic butter.",
      },
      {
        id: "butter-roti",
        name: "Butter Roti",
        category: "Breads",
        station: "TANDOOR",
        dietary: "VEG",
        isJain: true,
        fullPaise: rupeesToPaise(35),
        spiceLevel: "Mild",
        allergens: ["Gluten", "Dairy"],
        soldOut: false,
        description: "Whole-wheat tandoori roti brushed with warm butter.",
      },
      {
        id: "mango-lassi",
        name: "Mango Lassi",
        category: "Drinks",
        station: "DRINKS",
        dietary: "VEG",
        isJain: true,
        fullPaise: rupeesToPaise(120),
        spiceLevel: "Sweet",
        allergens: ["Dairy", "Nuts"],
        soldOut: false,
        description: "Chilled Alphonso mango curd drink with pistachio.",
      },
      {
        id: "masala-chai",
        name: "Masala Chai",
        category: "Drinks",
        station: "DRINKS",
        dietary: "VEG",
        isJain: true,
        fullPaise: rupeesToPaise(60),
        spiceLevel: "Mild",
        allergens: ["Dairy"],
        soldOut: false,
        description: "Ginger-cardamom Assam tea served hot in a kulhad.",
      },
    ],
    tables: [
      {
        id: "T1",
        label: "Table 01",
        zone: "Main Hall",
        seats: 4,
        guests: 4,
        status: "EATING",
        elapsedMinutes: 28,
        items: [
          {
            id: "t1-1",
            dishId: "veg-biryani",
            name: "Veg Biryani",
            station: "CURRY",
            unitPricePaise: rupeesToPaise(260),
            quantity: 2,
            allergenTag: "NUT ALLERGY",
          },
          {
            id: "t1-2",
            dishId: "paneer-makhani",
            name: "Paneer Makhani",
            station: "CURRY",
            unitPricePaise: rupeesToPaise(320),
            quantity: 1,
          },
        ],
      },
      {
        id: "T2",
        label: "Table 02",
        zone: "Main Hall",
        seats: 2,
        guests: 2,
        status: "AVAILABLE",
        elapsedMinutes: 0,
        items: [],
      },
      {
        id: "T3",
        label: "Table 03",
        zone: "Main Hall",
        seats: 4,
        guests: 3,
        status: "COOKING",
        elapsedMinutes: 11,
        items: [
          {
            id: "t3-1",
            dishId: "paneer-tikka",
            name: "Paneer Tikka",
            station: "TANDOOR",
            unitPricePaise: rupeesToPaise(270),
            quantity: 1,
            modifiers: ["EXTRA SPICY"],
          },
        ],
      },
      {
        id: "T4",
        label: "Table 04",
        zone: "Main Hall",
        seats: 4,
        guests: 0,
        status: "AVAILABLE",
        elapsedMinutes: 0,
        items: [],
      },
      {
        id: "T5",
        label: "Table 05",
        zone: "Main Hall",
        seats: 4,
        guests: 2,
        status: "NEEDS_HELP",
        elapsedMinutes: 14,
        helpNote: "Water requested · 0:18 ago",
        items: [
          {
            id: "t5-1",
            dishId: "paneer-makhani",
            name: "Paneer Makhani",
            station: "CURRY",
            unitPricePaise: rupeesToPaise(320),
            quantity: 1,
            modifiers: ["NO ONION"],
          },
          {
            id: "t5-2",
            dishId: "dal-makhani",
            name: "Dal Makhani",
            station: "CURRY",
            unitPricePaise: rupeesToPaise(280),
            quantity: 1,
          },
          {
            id: "t5-3",
            dishId: "garlic-naan",
            name: "Garlic Naan",
            station: "TANDOOR",
            unitPricePaise: rupeesToPaise(70),
            quantity: 4,
          },
          {
            id: "t5-4",
            dishId: "mango-lassi",
            name: "Mango Lassi",
            station: "DRINKS",
            unitPricePaise: rupeesToPaise(120),
            quantity: 2,
          },
          {
            id: "t5-5",
            dishId: "gulab-jamun",
            name: "Gulab Jamun",
            station: "DRINKS",
            unitPricePaise: rupeesToPaise(80),
            quantity: 1,
          },
        ],
      },
      {
        id: "T6",
        label: "Table 06",
        zone: "Main Hall",
        seats: 4,
        guests: 3,
        status: "BILL_DUE",
        elapsedMinutes: 46,
        items: [
          {
            id: "t6-1",
            dishId: "dal-makhani",
            name: "Dal Makhani",
            station: "CURRY",
            unitPricePaise: rupeesToPaise(280),
            quantity: 1,
          },
          {
            id: "t6-2",
            dishId: "paneer-tikka",
            name: "Paneer Tikka",
            station: "TANDOOR",
            unitPricePaise: rupeesToPaise(270),
            quantity: 1,
          },
          {
            id: "t6-3",
            dishId: "garlic-naan",
            name: "Garlic Naan",
            station: "TANDOOR",
            unitPricePaise: rupeesToPaise(70),
            quantity: 2,
          },
        ],
      },
      {
        id: "T7",
        label: "Table 07",
        zone: "Garden Deck",
        seats: 2,
        guests: 2,
        status: "BROWSING",
        elapsedMinutes: 3,
        items: [],
      },
      {
        id: "T8",
        label: "Table 08",
        zone: "Garden Deck",
        seats: 6,
        guests: 0,
        status: "AVAILABLE",
        elapsedMinutes: 0,
        items: [],
      },
      {
        id: "T9",
        label: "Table 09",
        zone: "Garden Deck",
        seats: 4,
        guests: 0,
        status: "CLEANING",
        elapsedMinutes: 4,
        items: [],
      },
      {
        id: "T10",
        label: "Table 10",
        zone: "Garden Deck",
        seats: 4,
        guests: 4,
        status: "NEW_ORDER",
        elapsedMinutes: 2,
        items: [],
      },
    ],
    kdsTickets: [
      {
        id: "kds-t5-tandoor",
        orderRef: "ORD-214",
        tableId: "T5",
        station: "TANDOOR",
        status: "NEW",
        elapsedSeconds: 45,
        items: [{ dishId: "garlic-naan", name: "Garlic Naan", quantity: 4, modifiers: [] }],
      },
      {
        id: "kds-t3-tandoor",
        orderRef: "ORD-211",
        tableId: "T3",
        station: "TANDOOR",
        status: "COOKING",
        elapsedSeconds: 375,
        items: [
          {
            dishId: "paneer-tikka",
            name: "Paneer Tikka",
            quantity: 1,
            modifiers: ["EXTRA SPICY"],
          },
        ],
      },
      {
        id: "kds-t5-curry",
        orderRef: "ORD-214",
        tableId: "T5",
        station: "CURRY",
        status: "NEW",
        elapsedSeconds: 70,
        items: [
          {
            dishId: "paneer-makhani",
            name: "Paneer Makhani",
            quantity: 1,
            modifiers: ["NO ONION"],
          },
        ],
      },
      {
        id: "kds-t1-curry",
        orderRef: "ORD-208",
        tableId: "T1",
        station: "CURRY",
        status: "COOKING",
        elapsedSeconds: 680,
        items: [
          {
            dishId: "veg-biryani",
            name: "Veg Biryani",
            quantity: 1,
            modifiers: [],
            allergenTag: "NUT ALLERGY",
          },
        ],
      },
      {
        id: "kds-t5-drinks",
        orderRef: "ORD-214",
        tableId: "T5",
        station: "DRINKS",
        status: "NEW",
        elapsedSeconds: 30,
        items: [{ dishId: "mango-lassi", name: "Mango Lassi", quantity: 2, modifiers: [] }],
      },
    ],
    qrOrders: [
      {
        id: "ORD-214",
        tableId: "T5",
        source: "QR",
        status: "ORDERED",
        createdAtLabel: "00:45 ago",
        items: [
          {
            id: "q-1",
            dishId: "paneer-makhani",
            name: "Paneer Makhani",
            station: "CURRY",
            unitPricePaise: rupeesToPaise(320),
            quantity: 1,
            modifiers: ["NO ONION"],
          },
          {
            id: "q-2",
            dishId: "garlic-naan",
            name: "Garlic Naan",
            station: "TANDOOR",
            unitPricePaise: rupeesToPaise(70),
            quantity: 4,
          },
          {
            id: "q-3",
            dishId: "mango-lassi",
            name: "Mango Lassi",
            station: "DRINKS",
            unitPricePaise: rupeesToPaise(120),
            quantity: 2,
          },
        ],
        totalPaise: rupeesToPaise(840),
      },
    ],
    waiterAlerts: [
      {
        id: "alert-t5-water",
        tableId: "T5",
        type: "WATER",
        message: "T5 · Water Requested",
        ageLabel: "0:18 ago",
        resolved: false,
      },
      {
        id: "alert-t3-ready",
        tableId: "T3",
        type: "PICKUP",
        message: "T3 · Curry Station Ready for Pickup",
        ageLabel: "0:42 ago",
        resolved: false,
      },
    ],
    analytics: {
      activeTablesCount: 6,
      ordersToday: 46,
      netSalesPaise: rupeesToPaise(48_520),
      upiSharePercent: 64,
      cardSharePercent: 22,
      cashSharePercent: 14,
      hourlyRevenuePaise: [
        { hour: "12p", amountPaise: rupeesToPaise(3_400) },
        { hour: "1p", amountPaise: rupeesToPaise(7_200) },
        { hour: "2p", amountPaise: rupeesToPaise(6_100) },
        { hour: "4p", amountPaise: rupeesToPaise(2_800) },
        { hour: "6p", amountPaise: rupeesToPaise(4_220) },
        { hour: "7p", amountPaise: rupeesToPaise(7_900) },
        { hour: "8p", amountPaise: rupeesToPaise(9_600) },
        { hour: "9p", amountPaise: rupeesToPaise(7_300) },
      ],
      topDishes: [
        { name: "Paneer Makhani", count: 29 },
        { name: "Garlic Naan", count: 64 },
        { name: "Dal Makhani", count: 24 },
        { name: "Mango Lassi", count: 22 },
        { name: "Veg Biryani", count: 18 },
      ],
      auditLog: [
        {
          id: "aud-1",
          time: "20:14",
          tableId: "T6",
          action: "Discount 5%",
          reason: "Regular family table",
          amountPaise: rupeesToPaise(35),
          staff: "Manager (PIN)",
        },
        {
          id: "aud-2",
          time: "19:42",
          tableId: "T2",
          action: "Item Void",
          reason: "Duplicate roti punch corrected",
          amountPaise: rupeesToPaise(35),
          staff: "Rahul",
        },
      ],
    },
    crmGuests: [
      {
        id: "g-aman",
        name: "Aman S.",
        visits: 8,
        lifetimeSpendPaise: rupeesToPaise(9_420),
        favoriteDish: "Paneer Makhani",
        points: 160,
        consentStatus: "OPTED_IN",
        consentTimestamp: "2026-10-12 20:41 IST",
      },
      {
        id: "g-meera",
        name: "Meera K.",
        visits: 12,
        lifetimeSpendPaise: rupeesToPaise(15_800),
        favoriteDish: "Dal Makhani",
        points: 240,
        consentStatus: "OPTED_IN",
        consentTimestamp: "2026-09-03 19:15 IST",
      },
      {
        id: "g-rohan",
        name: "Rohan P.",
        visits: 4,
        lifetimeSpendPaise: rupeesToPaise(4_280),
        favoriteDish: "Veg Biryani",
        points: 85,
        consentStatus: "TRANSACTIONAL_ONLY",
        consentTimestamp: "2026-11-18 14:02 IST",
      },
      {
        id: "g-neha",
        name: "Neha D.",
        visits: 6,
        lifetimeSpendPaise: rupeesToPaise(6_900),
        favoriteDish: "Mango Lassi",
        points: 130,
        consentStatus: "OPTED_IN",
        consentTimestamp: "2026-11-29 21:05 IST",
      },
      {
        id: "g-suresh",
        name: "Suresh R.",
        visits: 3,
        lifetimeSpendPaise: rupeesToPaise(3_150),
        favoriteDish: "Garlic Naan",
        points: 60,
        consentStatus: "STOP_OPT_OUT",
        consentTimestamp: "STOP received 2026-12-08",
      },
      {
        id: "g-kavita",
        name: "Kavita J.",
        visits: 9,
        lifetimeSpendPaise: rupeesToPaise(11_240),
        favoriteDish: "Paneer Tikka",
        points: 190,
        consentStatus: "OPTED_IN",
        consentTimestamp: "2026-12-01 20:19 IST",
      },
    ],
    inventory: [
      {
        id: "inv-paneer",
        name: "Fresh Malai Paneer",
        abcClass: "A",
        unit: "g",
        currentQty: 6_400,
        parQty: 8_000,
        unitCostLabel: "₹420 / kg",
        varianceAlert: "+3.2% Paneer variance vs recipe theoretical",
      },
      {
        id: "inv-rice",
        name: "Aged Basmati Rice",
        abcClass: "A",
        unit: "g",
        currentQty: 18_500,
        parQty: 15_000,
        unitCostLabel: "₹145 / kg",
      },
      {
        id: "inv-butter",
        name: "Amul Butter",
        abcClass: "A",
        unit: "g",
        currentQty: 2_800,
        parQty: 3_500,
        unitCostLabel: "₹560 / kg",
      },
      {
        id: "inv-cream",
        name: "Fresh Cream",
        abcClass: "B",
        unit: "ml",
        currentQty: 2_100,
        parQty: 2_000,
        unitCostLabel: "₹260 / L",
      },
      {
        id: "inv-puree",
        name: "Tomato Puree",
        abcClass: "B",
        unit: "g",
        currentQty: 7_200,
        parQty: 6_000,
        unitCostLabel: "₹95 / kg",
      },
      {
        id: "inv-urad",
        name: "Whole Black Urad",
        abcClass: "B",
        unit: "g",
        currentQty: 4_500,
        parQty: 5_000,
        unitCostLabel: "₹160 / kg",
      },
      {
        id: "inv-chilli",
        name: "Kashmiri Red Chilli",
        abcClass: "C",
        unit: "g",
        currentQty: 950,
        parQty: 800,
        unitCostLabel: "₹740 / kg",
      },
      {
        id: "inv-cardamom",
        name: "Green Cardamom",
        abcClass: "C",
        unit: "g",
        currentQty: 320,
        parQty: 300,
        unitCostLabel: "₹2,400 / kg",
      },
    ],
    approvalGateEnabled: false,
    nextInvoiceSeq: 214,
    lastSettledReceipt: null,
    simulatedDeductionCount: 0,
  };
}

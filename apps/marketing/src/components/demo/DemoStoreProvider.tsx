"use client";

import * as React from "react";
import { createStore, useStore } from "zustand";
import {
  createInitialDemoState,
  DEMO_RECIPE_PANEER_MAKHANI,
  type DemoLineItem,
  type DemoStateData,
  type DemoStation,
  type DemoTabId,
  type KdsTicket,
  type SettledReceipt,
} from "@/data/demo-seed";
import { calculatePosBill, validateMixedTender, type GstMode, type MixedTenderEntry } from "@/lib/money";

export interface GuidedTourSteps {
  orderNoOnion: boolean;
  kdsReady: boolean;
  waiterWater: boolean;
  posSettle: boolean;
}

const INITIAL_TOUR_STEPS: GuidedTourSteps = {
  orderNoOnion: false,
  kdsReady: false,
  waiterWater: false,
  posSettle: false,
};

export interface DemoStoreActions {
  activeTab: DemoTabId;
  lastBumpedTicket: KdsTicket | null;
  statusMessage: string | null;
  tourDismissed: boolean;
  tourSteps: GuidedTourSteps;
  dismissTour: () => void;
  setActiveTab: (tab: DemoTabId) => void;
  clearStatusMessage: () => void;
  resetDemo: () => void;
  placeOrder: (payload: {
    tableId: string;
    source: "QR" | "WAITER";
    items: DemoLineItem[];
  }) => { orderId: string; pendingApproval: boolean };
  approvePendingOrder: (orderId: string) => void;
  toggleApprovalGate: () => void;
  advanceKdsTicket: (ticketId: string) => void;
  recallLastBumpedTicket: () => void;
  toggleDish86: (dishId: string) => void;
  triggerServiceCall: (tableId: string, type: "WATER" | "WAITER" | "BILL") => void;
  resolveWaiterAlert: (alertId: string) => void;
  sendTableOrderToKitchen: (tableId: string) => void;
  transferTable: (fromId: string, toId: string) => void;
  markTableClean: (tableId: string) => void;
  settlePosBill: (payload: {
    tableId: string;
    items: DemoLineItem[];
    discountPercent: number;
    discountReason: string;
    gstMode: GstMode;
    tipPercent: number;
    splitLabel: string;
    tenders: MixedTenderEntry[];
  }) => { ok: boolean; error?: string; receipt?: SettledReceipt };
  awardGuestPoints: (guestId: string, points: number) => void;
  redeemGuestReward: (guestId: string, costPts: number) => void;
  simulateRecipeDeduction: () => void;
}

export type DemoStore = DemoStateData & DemoStoreActions;

function groupTicketsByStation(
  orderRef: string,
  tableId: string,
  items: DemoLineItem[],
): KdsTicket[] {
  const map = new Map<DemoStation, KdsTicket["items"]>();
  for (const item of items) {
    const existing = map.get(item.station) ?? [];
    existing.push({
      dishId: item.dishId,
      name: item.name,
      quantity: item.quantity,
      modifiers: item.modifiers ?? [],
      allergenTag: item.allergenTag,
    });
    map.set(item.station, existing);
  }
  const tickets: KdsTicket[] = [];
  for (const [station, stationItems] of map.entries()) {
    tickets.push({
      id: `kds-${orderRef}-${station.toLowerCase()}-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      orderRef,
      tableId,
      station,
      status: "NEW",
      elapsedSeconds: 5,
      items: stationItems,
    });
  }
  return tickets;
}

function makeDemoStore(initialTab: DemoTabId = "pos") {
  return createStore<DemoStore>()((set, get) => ({
    ...createInitialDemoState(),
    activeTab: initialTab,
    lastBumpedTicket: null,
    statusMessage: null,
    tourDismissed: false,
    tourSteps: { ...INITIAL_TOUR_STEPS },

    dismissTour: () => set({ tourDismissed: true }),
    setActiveTab: (tab) => set({ activeTab: tab }),
    clearStatusMessage: () => set({ statusMessage: null }),

    resetDemo: () =>
      set((state) => ({
        ...createInitialDemoState(),
        activeTab: state.activeTab,
        lastBumpedTicket: null,
        tourDismissed: false,
        tourSteps: { ...INITIAL_TOUR_STEPS },
        statusMessage: "Demo reset to deterministic sample state (Zaika Spice Kitchen).",
      })),

    placeOrder: ({ tableId, source, items }) => {
      const state = get();
      const orderNum = 215 + state.qrOrders.length;
      const orderId = `ORD-${orderNum}`;
      const pendingApproval = source === "QR" && state.approvalGateEnabled;
      const totalPaise = items.reduce((s, i) => s + i.unitPricePaise * i.quantity, 0);

      const newQrOrder = {
        id: orderId,
        tableId,
        source,
        status: pendingApproval ? ("PENDING_APPROVAL" as const) : ("ORDERED" as const),
        createdAtLabel: "Just now",
        items,
        totalPaise,
      };

      const nextTickets = pendingApproval
        ? state.kdsTickets
        : [...groupTicketsByStation(orderId, tableId, items), ...state.kdsTickets];

      const nextAlerts = pendingApproval
        ? [
            {
              id: `alert-approval-${orderId}`,
              tableId,
              type: "APPROVAL" as const,
              message: `${tableId} · Pending QR Approval (${orderId})`,
              ageLabel: "Just now",
              resolved: false,
              orderId,
            },
            ...state.waiterAlerts,
          ]
        : state.waiterAlerts;

      const nextTables = state.tables.map((t) =>
        t.id === tableId
          ? {
              ...t,
              status: pendingApproval ? ("NEW_ORDER" as const) : ("COOKING" as const),
              items: [...t.items, ...items],
              elapsedMinutes: Math.max(t.elapsedMinutes, 1),
            }
          : t,
      );

      const hasNoOnion = items.some((i) =>
        (i.modifiers ?? []).some((m) => /no\s*onion/i.test(m)),
      );

      set({
        qrOrders: [newQrOrder, ...state.qrOrders],
        kdsTickets: nextTickets,
        waiterAlerts: nextAlerts,
        tables: nextTables,
        tourSteps:
          source === "QR" || hasNoOnion
            ? { ...state.tourSteps, orderNoOnion: true }
            : state.tourSteps,
        statusMessage: pendingApproval
          ? `${orderId} queued for staff approval in Waiter App.`
          : `${orderId} sent to KDS stations and Floor Map updated for ${tableId}.`,
      });

      return { orderId, pendingApproval };
    },

    approvePendingOrder: (orderId) => {
      const state = get();
      const ord = state.qrOrders.find((o) => o.id === orderId);
      if (!ord || ord.status !== "PENDING_APPROVAL") return;

      const newTickets = groupTicketsByStation(ord.id, ord.tableId, ord.items);
      set({
        qrOrders: state.qrOrders.map((o) =>
          o.id === orderId ? { ...o, status: "ORDERED" } : o,
        ),
        kdsTickets: [...newTickets, ...state.kdsTickets],
        waiterAlerts: state.waiterAlerts.map((a) =>
          a.orderId === orderId ? { ...a, resolved: true } : a,
        ),
        tables: state.tables.map((t) =>
          t.id === ord.tableId ? { ...t, status: "COOKING" } : t,
        ),
        statusMessage: `${orderId} approved and split across KDS stations.`,
      });
    },

    toggleApprovalGate: () =>
      set((state) => ({
        approvalGateEnabled: !state.approvalGateEnabled,
        statusMessage: !state.approvalGateEnabled
          ? "Staff Approval Gate ON — new QR orders wait in Waiter App."
          : "Staff Approval Gate OFF — new QR orders fire straight to KDS.",
      })),

    advanceKdsTicket: (ticketId) => {
      const state = get();
      const ticket = state.kdsTickets.find((t) => t.id === ticketId);
      if (!ticket) return;

      const nextStatus: KdsTicket["status"] =
        ticket.status === "NEW"
          ? "COOKING"
          : ticket.status === "COOKING"
            ? "READY"
            : ticket.status === "READY"
              ? "BUMPED"
              : "BUMPED";

      const nextTickets = state.kdsTickets.map((t) =>
        t.id === ticketId ? { ...t, status: nextStatus } : t,
      );

      let nextQrOrders = state.qrOrders;
      let nextAlerts = state.waiterAlerts;

      if (nextStatus === "COOKING") {
        nextQrOrders = state.qrOrders.map((o) =>
          o.id === ticket.orderRef || o.tableId === ticket.tableId
            ? { ...o, status: "COOKING" }
            : o,
        );
      } else if (nextStatus === "READY") {
        nextQrOrders = state.qrOrders.map((o) =>
          o.id === ticket.orderRef || o.tableId === ticket.tableId
            ? { ...o, status: "READY" }
            : o,
        );
        nextAlerts = [
          {
            id: `pickup-${ticketId}`,
            tableId: ticket.tableId,
            type: "PICKUP",
            message: `${ticket.tableId} · ${ticket.station} Ready for Pickup`,
            ageLabel: "Just now",
            resolved: false,
          },
          ...state.waiterAlerts,
        ];
      }

      set({
        kdsTickets: nextTickets,
        qrOrders: nextQrOrders,
        waiterAlerts: nextAlerts,
        tourSteps:
          nextStatus === "READY"
            ? { ...state.tourSteps, kdsReady: true }
            : state.tourSteps,
        lastBumpedTicket: nextStatus === "BUMPED" ? ticket : state.lastBumpedTicket,
        statusMessage: `${ticket.tableId} (${ticket.station}) marked ${nextStatus}.`,
      });
    },

    recallLastBumpedTicket: () => {
      const state = get();
      if (!state.lastBumpedTicket) return;
      const recalledId = state.lastBumpedTicket.id;
      set({
        kdsTickets: state.kdsTickets.map((t) =>
          t.id === recalledId ? { ...t, status: "READY" as const } : t,
        ),
        lastBumpedTicket: null,
        statusMessage: `Recalled ${state.lastBumpedTicket.tableId} (${state.lastBumpedTicket.station}) back to READY.`,
      });
    },

    toggleDish86: (dishId) =>
      set((state) => {
        const target = state.menu.find((m) => m.id === dishId);
        if (!target) return state;
        const nextSoldOut = !target.soldOut;
        return {
          menu: state.menu.map((m) =>
            m.id === dishId ? { ...m, soldOut: nextSoldOut } : m,
          ),
          statusMessage: nextSoldOut
            ? `${target.name} marked 86 Sold Out — disabled live inside QR Menu.`
            : `${target.name} restored to Available inside QR Menu.`,
        };
      }),

    triggerServiceCall: (tableId, type) =>
      set((state) => {
        const msg =
          type === "WATER"
            ? `${tableId} · Water Requested`
            : type === "BILL"
              ? `${tableId} · Bill Requested`
              : `${tableId} · Waiter Assistance Requested`;
        return {
          waiterAlerts: [
            {
              id: `call-${type}-${Date.now()}`,
              tableId,
              type,
              message: msg,
              ageLabel: "Just now",
              resolved: false,
            },
            ...state.waiterAlerts,
          ],
          tables: state.tables.map((t) =>
            t.id === tableId
              ? {
                  ...t,
                  status: type === "BILL" ? "BILL_DUE" : "NEEDS_HELP",
                  helpNote: `${msg} · Just now`,
                }
              : t,
          ),
          statusMessage: `${msg} — pushed to Waiter App & Floor Map.`,
        };
      }),

    resolveWaiterAlert: (alertId) =>
      set((state) => {
        const target = state.waiterAlerts.find((a) => a.id === alertId);
        if (!target) return state;
        const nextAlerts = state.waiterAlerts.map((a) =>
          a.id === alertId ? { ...a, resolved: true } : a,
        );
        const stillHasHelp = nextAlerts.some(
          (a) => a.tableId === target.tableId && !a.resolved && a.type !== "PICKUP",
        );
        return {
          waiterAlerts: nextAlerts,
          tourSteps:
            target.type === "WATER"
              ? { ...state.tourSteps, waiterWater: true }
              : state.tourSteps,
          tables: state.tables.map((t) =>
            t.id === target.tableId && !stillHasHelp && t.status === "NEEDS_HELP"
              ? { ...t, status: t.items.length > 0 ? "EATING" : "AVAILABLE", helpNote: undefined }
              : t,
          ),
          statusMessage: `Resolved: ${target.message}`,
        };
      }),

    sendTableOrderToKitchen: (tableId) =>
      set((state) => {
        const table = state.tables.find((t) => t.id === tableId);
        if (!table) return state;
        const itemsToSend =
          table.items.length > 0
            ? table.items
            : [
                {
                  id: `auto-${Date.now()}`,
                  dishId: "masala-chai",
                  name: "Masala Chai",
                  station: "DRINKS" as const,
                  unitPricePaise: 6_000,
                  quantity: 1,
                },
              ];
        const newTickets = groupTicketsByStation(`FLR-${tableId}`, tableId, itemsToSend);
        return {
          kdsTickets: [...newTickets, ...state.kdsTickets],
          tables: state.tables.map((t) =>
            t.id === tableId ? { ...t, status: "COOKING", items: itemsToSend } : t,
          ),
          statusMessage: `Sent ${tableId} order to KDS stations.`,
        };
      }),

    transferTable: (fromId, toId) =>
      set((state) => {
        const fromTable = state.tables.find((t) => t.id === fromId);
        const toTable = state.tables.find((t) => t.id === toId);
        if (!fromTable || !toTable || fromId === toId) return state;

        return {
          tables: state.tables.map((t) => {
            if (t.id === fromId) {
              return { ...t, status: "CLEANING", items: [], guests: 0, helpNote: undefined };
            }
            if (t.id === toId) {
              return {
                ...t,
                status: fromTable.items.length > 0 ? "EATING" : "BROWSING",
                items: [...fromTable.items],
                guests: fromTable.guests || 2,
                elapsedMinutes: fromTable.elapsedMinutes,
                helpNote: fromTable.helpNote,
              };
            }
            return t;
          }),
          kdsTickets: state.kdsTickets.map((k) =>
            k.tableId === fromId ? { ...k, tableId: toId } : k,
          ),
          statusMessage: `Transferred active bill & tickets from ${fromId} → ${toId}.`,
        };
      }),

    markTableClean: (tableId) =>
      set((state) => ({
        tables: state.tables.map((t) =>
          t.id === tableId
            ? { ...t, status: "AVAILABLE", items: [], guests: 0, elapsedMinutes: 0, helpNote: undefined }
            : t,
        ),
        statusMessage: `${tableId} marked Clean & AVAILABLE.`,
      })),

    settlePosBill: ({
      tableId,
      items,
      discountPercent,
      discountReason,
      gstMode,
      tipPercent,
      splitLabel,
      tenders,
    }) => {
      if (items.length === 0) {
        return { ok: false, error: "Add at least one item before settling." };
      }
      const bill = calculatePosBill({
        items,
        gstMode,
        discountPercent,
        serviceChargeBps: 0, // Strictly OFF by default
        tipPercent,
      });

      const validation = validateMixedTender(bill.grandTotalPaise, tenders);
      if (!validation.valid) {
        return {
          ok: false,
          error: "Tender split must equal the exact bill grand total in paise.",
        };
      }

      const state = get();
      const invSeq = state.nextInvoiceSeq;
      const invoiceNumber = `INV-2627-${String(invSeq).padStart(6, "0")}`;
      const tableLabel =
        tableId === "WALK_IN"
          ? "Walk-In Parcel"
          : (state.tables.find((t) => t.id === tableId)?.label ?? tableId);

      const receipt: SettledReceipt = {
        invoiceNumber,
        tableLabel,
        gstMode,
        items,
        grossSubtotalPaise: bill.grossSubtotalPaise,
        discountPercent,
        discountPaise: bill.discountPaise,
        discountReason: discountPercent > 0 ? discountReason : undefined,
        taxableSubtotalPaise: bill.taxableSubtotalPaise,
        cgstPaise: bill.gst.cgstPaise,
        sgstPaise: bill.gst.sgstPaise,
        tipPaise: bill.tipPaise,
        grandTotalPaise: bill.grandTotalPaise,
        splitLabel,
        tenders,
        settledAt: "21:15 IST (Sample)",
      };

      const nextAudit =
        discountPercent > 0
          ? [
              {
                id: `aud-${Date.now()}`,
                time: "21:15",
                tableId,
                action: `Discount ${discountPercent}%`,
                reason: discountReason || "Counter approved",
                amountPaise: bill.discountPaise,
                staff: discountPercent > 10 ? "Manager (PIN 1234)" : "Cashier",
              },
              ...state.analytics.auditLog,
            ]
          : state.analytics.auditLog;

      set({
        nextInvoiceSeq: invSeq + 1,
        lastSettledReceipt: receipt,
        tourSteps: { ...state.tourSteps, posSettle: true },
        tables:
          tableId === "WALK_IN"
            ? state.tables
            : state.tables.map((t) =>
                t.id === tableId ? { ...t, status: "CLEANING", helpNote: undefined } : t,
              ),
        analytics: {
          ...state.analytics,
          ordersToday: state.analytics.ordersToday + 1,
          netSalesPaise: state.analytics.netSalesPaise + bill.taxableSubtotalPaise,
          activeTablesCount:
            tableId === "WALK_IN"
              ? state.analytics.activeTablesCount
              : Math.max(0, state.analytics.activeTablesCount - 1),
          auditLog: nextAudit,
        },
        statusMessage: `Settled ${invoiceNumber} (${tableLabel}) — Analytics Today's Sales & Order Count updated live.`,
      });

      return { ok: true, receipt };
    },

    awardGuestPoints: (guestId, points) =>
      set((state) => ({
        crmGuests: state.crmGuests.map((g) =>
          g.id === guestId ? { ...g, points: g.points + points, visits: g.visits + 1 } : g,
        ),
        statusMessage: `Simulated +${points} loyalty points visit.`,
      })),

    redeemGuestReward: (guestId, costPts) =>
      set((state) => {
        const guest = state.crmGuests.find((g) => g.id === guestId);
        if (!guest || guest.points < costPts) return state;
        return {
          crmGuests: state.crmGuests.map((g) =>
            g.id === guestId ? { ...g, points: g.points - costPts } : g,
          ),
          statusMessage: `Redeemed Free Mango Lassi reward for ${guest.name} (-${costPts} pts).`,
        };
      }),

    simulateRecipeDeduction: () =>
      set((state) => ({
        simulatedDeductionCount: state.simulatedDeductionCount + 1,
        inventory: state.inventory.map((item) => {
          const recipeLine = DEMO_RECIPE_PANEER_MAKHANI.find(
            (r) => r.ingredientId === item.id,
          );
          if (!recipeLine) return item;
          return { ...item, currentQty: Math.max(0, item.currentQty - recipeLine.qty) };
        }),
        statusMessage: "Simulated 1× Paneer Makhani deduction (200g Paneer, 80g Tomato Puree, 25g Butter, 30ml Cream).",
      })),
  }));
}

type DemoStoreApi = ReturnType<typeof makeDemoStore>;
const DemoStoreContext = React.createContext<DemoStoreApi | null>(null);

export function DemoStoreProvider({
  initialTab = "pos",
  children,
}: {
  initialTab?: DemoTabId;
  children: React.ReactNode;
}) {
  const storeRef = React.useRef<DemoStoreApi | null>(null);
  if (!storeRef.current) {
    storeRef.current = makeDemoStore(initialTab);
  }
  return (
    <DemoStoreContext.Provider value={storeRef.current}>
      {children}
    </DemoStoreContext.Provider>
  );
}

export function useDemoStore<T>(selector: (state: DemoStore) => T): T {
  const store = React.useContext(DemoStoreContext);
  if (!store) {
    throw new Error("useDemoStore must be used inside DemoStoreProvider");
  }
  return useStore(store, selector);
}

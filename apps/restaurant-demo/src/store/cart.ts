import { create } from "zustand";
import type { DietaryType, MenuDish } from "@/config/restaurant-config";

export type PortionSize = "half" | "full";

export interface CartItem {
  key: string;
  dishId: string;
  name: string;
  dietary: DietaryType;
  size: PortionSize;
  unitPricePaise: number;
  isJain: boolean;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  drawerOpen: boolean;
  addItem: (dish: MenuDish, size: PortionSize) => void;
  updateQty: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  setDrawerOpen: (open: boolean) => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  drawerOpen: false,

  addItem: (dish, size) => {
    if (dish.soldOut) return;
    const unitPricePaise =
      size === "half" && dish.halfPaise !== undefined ? dish.halfPaise : dish.fullPaise;
    const resolvedSize: PortionSize =
      size === "half" && dish.halfPaise !== undefined ? "half" : "full";
    const key = `${dish.id}:${resolvedSize}`;

    set((state) => {
      const existing = state.items.find((i) => i.key === key);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.key === key ? { ...i, quantity: i.quantity + 1 } : i,
          ),
        };
      }
      return {
        items: [
          ...state.items,
          {
            key,
            dishId: dish.id,
            name: dish.name,
            dietary: dish.dietary,
            size: resolvedSize,
            unitPricePaise,
            isJain: dish.isJain,
            quantity: 1,
          },
        ],
      };
    });
  },

  updateQty: (key, delta) =>
    set((state) => ({
      items: state.items
        .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0),
    })),

  removeItem: (key) =>
    set((state) => ({
      items: state.items.filter((i) => i.key !== key),
    })),

  clearCart: () => set({ items: [] }),
  setDrawerOpen: (open) => set({ drawerOpen: open }),
}));

export function getCartSubtotalPaise(items: readonly CartItem[]): number {
  return items.reduce((sum, item) => sum + item.unitPricePaise * item.quantity, 0);
}

export function getCartCount(items: readonly CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

import type { MenuCategory } from "@/types";

export const businessCategories: Array<{ id: MenuCategory | "semua"; label: string }> = [
  { id: "semua", label: "Semua" },
  { id: "makanan", label: "Makanan" },
  { id: "minuman", label: "Minuman" },
  { id: "snack", label: "Snack" },
  { id: "paket", label: "Paket" },
];

export const analyticsQuickPrompts = [
  "Menu apa yang harus dipush malam ini?",
  "Jam berapa dapur mulai overload?",
  "Promo mana yang paling cepat menaikkan AOV?",
];

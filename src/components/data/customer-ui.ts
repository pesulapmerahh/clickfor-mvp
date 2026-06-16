import { Building2, Clock3, CreditCard, Globe, QrCode, Store, Utensils, Wallet } from "lucide-react";

import type { MenuCategory } from "@/types";

export const customerCategories: Array<{ id: MenuCategory | "semua"; label: string; emoji: string }> = [
  { id: "semua", label: "Semua", emoji: "All" },
  { id: "makanan", label: "Makanan", emoji: "Food" },
  { id: "minuman", label: "Minuman", emoji: "Drink" },
  { id: "snack", label: "Snack", emoji: "Snack" },
  { id: "paket", label: "Paket", emoji: "Paket" },
];

export const paymentIconMap: Record<string, typeof QrCode> = {
  qr: QrCode,
  wallet: Wallet,
  bank: Building2,
  card: CreditCard,
  store: Store,
  debit: Globe,
  later: Clock3,
  cash: Utensils,
};

export const statusSteps = ["Pesanan diterima", "Sedang diproses", "Siap diambil"] as const;

export const confettiColors = ["#baff58", "#86efac", "#fbbf24", "#f472b6", "#60a5fa", "#a78bfa"];

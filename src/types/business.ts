import type { LucideIcon } from "lucide-react";

export type OwnerNavChild = {
  label: string;
  href: string;
};

export type OwnerNavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  children?: OwnerNavChild[];
};

export type CartItem = {
  id: string;
  name: string;
  price: number;
  qty: number;
};

export type CatalogFormData = {
  name: string;
  category: "makanan" | "minuman" | "snack" | "paket";
  price: number;
  status: "Aktif" | "Draft";
};

export type DiscountFormData = {
  name: string;
  discountType: "Persentase" | "Nominal" | "Bundling";
  value: number;
  period: string;
};

export type TaxFormData = {
  tax: number;
  service: number;
  rounding: number;
};

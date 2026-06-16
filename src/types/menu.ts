import type { LucideIcon } from "lucide-react";

export type MenuCategory = "makanan" | "minuman" | "snack" | "paket";

export type MenuItem = {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  prepTime: number;
  tags: string[];
  popular?: boolean;
  icon: LucideIcon;
  image?: string;
  gradientFrom: string;
  gradientTo: string;
};

import {
  BarChart3,
  Bot,
  CircleDollarSign,
  ClipboardList,
  Home,
  Package,
  QrCode,
  ReceiptText,
  Settings,
  UserPlus,
} from "lucide-react";

import type { OwnerNavItem } from "@/types";

export const ownerNav: OwnerNavItem[] = [
  { label: "Home", href: "/business", icon: Home },
  { label: "Pesanan", href: "/business/orders", icon: ClipboardList },
  {
    label: "Produk",
    href: "/business/products",
    icon: Package,
    children: [
      { label: "Katalog", href: "/business/products/catalog" },
      { label: "Diskon", href: "/business/products/discounts" },
      { label: "Pajak", href: "/business/products/taxes" },
    ],
  },
  { label: "Tagihan", href: "/business/billing", icon: ReceiptText },
  { label: "Analisa", href: "/business/analytics", icon: BarChart3 },
  { label: "AI", href: "/business/ai", icon: Bot },
  { label: "Undang Karyawan", href: "/business/invite", icon: UserPlus },
  { label: "QR Meja", href: "/business/tables", icon: QrCode },
  { label: "POS Kasir", href: "/business/pos", icon: CircleDollarSign },
  { label: "Workspace Setting", href: "/business/settings", icon: Settings },
];

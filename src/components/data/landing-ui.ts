import { BarChart3, Bot, QrCode, Store, UsersRound } from "lucide-react";

export const landingFeaturesList = [
  {
    title: "Self-Service QR",
    description: "Scan QR code meja, pesan menu, dan bayar instan.",
    icon: QrCode,
    href: "/customer/table/07",
    color: "text-emerald-500 bg-emerald-500/10",
  },
  {
    title: "POS Kasir & KDS",
    description: "Layar monitor dapur & kasir real-time tanpa jeda.",
    icon: Store,
    href: "/business/pos",
    color: "text-blue-500 bg-blue-500/10",
  },
  {
    title: "AI Insight",
    description: "Prediksi penjualan & rekomendasi taktis dari AI.",
    icon: Bot,
    href: "/business",
    color: "text-amber-500 bg-amber-500/10",
  },
  {
    title: "Manajemen Tim",
    description: "Atur role staff dapur, kasir, dengan kode akses.",
    icon: UsersRound,
    href: "/employee/join",
    color: "text-purple-500 bg-purple-500/10",
  },
];

export const landingAccessList = [
  {
    title: "QR Menu Pelanggan",
    description: "Pesan langsung dari Meja 07",
    href: "/customer/table/07",
    icon: QrCode,
  },
  {
    title: "POS Kasir Kedai",
    description: "Aplikasi kasir untuk transaksi offline",
    href: "/business/pos",
    icon: Store,
  },
  {
    title: "Kitchen Console (KDS)",
    description: "Portal pengerjaan pesanan dapur",
    href: "/employee/join",
    icon: UsersRound,
  },
  {
    title: "Dashboard Owner",
    description: "Laporan omzet, menu, & insight AI",
    href: "/business",
    icon: BarChart3,
  },
];

import { BriefcaseBusiness, CreditCard, QrCode, Store, UserRoundCheck } from "lucide-react";

export const welcomeSlides = [
  {
    badge: "Customer QR",
    title: "Customer duduk, scan QR meja, lalu pesan tanpa antre.",
    description:
      "Setiap meja punya URL berbeda. Menu, catatan, keranjang, pembayaran, dan notifikasi pickup berjalan dalam satu flow.",
    imageSrc: "/images/welcome/shop.png",
    metric: { label: "Meja aktif", value: "07", trend: "QR ready" },
    icon: QrCode,
    bgLightFrom: "oklch(0.92 0.04 145)",
    bgLightVia: "oklch(0.97 0.02 140)",
    bgLightTo: "oklch(0.99 0.005 128.8)",
    bgDarkFrom: "oklch(0.22 0.06 160)",
    bgDarkVia: "oklch(0.16 0.04 145)",
    bgDarkTo: "oklch(0.11 0.018 128.8)",
    accent: "oklch(0.849 0.207 128.8)",
    features: [
      { name: "QR Menu", label: "Ready", lightColor: "text-emerald-800 bg-emerald-500/8 border-emerald-500/20", darkColor: "dark:text-primary dark:bg-primary/12 dark:border-primary/25" },
      { name: "POS Kasir", label: "Ready", lightColor: "text-emerald-800 bg-emerald-500/8 border-emerald-500/20", darkColor: "dark:text-primary dark:bg-primary/12 dark:border-primary/25" },
      { name: "AI Insight", label: "Ready", lightColor: "text-emerald-800 bg-emerald-500/8 border-emerald-500/20", darkColor: "dark:text-primary dark:bg-primary/12 dark:border-primary/25" },
    ],
  },
  {
    badge: "Pembayaran lengkap",
    title: "Bayar lewat QRIS, e-wallet, VA, kartu kredit, atau di kasir.",
    description:
      "Semua metode pembayaran populer Indonesia terintegrasi: GoPay, OVO, DANA, BCA, BNI, Mandiri, dan lebih banyak lagi.",
    imageSrc: "/images/welcome/slide-getstarted.png",
    metric: { label: "Status", value: "Lunas", trend: "Auto POS" },
    icon: CreditCard,
    bgLightFrom: "oklch(0.90 0.04 220)",
    bgLightVia: "oklch(0.96 0.02 210)",
    bgLightTo: "oklch(0.99 0.005 128.8)",
    bgDarkFrom: "oklch(0.20 0.04 220)",
    bgDarkVia: "oklch(0.14 0.03 200)",
    bgDarkTo: "oklch(0.11 0.018 128.8)",
    accent: "oklch(0.72 0.15 220)",
    features: [
      { name: "QRIS Pay", label: "Ready", lightColor: "text-blue-800 bg-blue-500/8 border-blue-500/20", darkColor: "dark:text-blue-400 dark:bg-blue-500/12 dark:border-blue-500/25" },
      { name: "E-Wallet", label: "Ready", lightColor: "text-blue-800 bg-blue-500/8 border-blue-500/20", darkColor: "dark:text-blue-400 dark:bg-blue-500/12 dark:border-blue-500/25" },
      { name: "VA Bank", label: "Ready", lightColor: "text-blue-800 bg-blue-500/8 border-blue-500/20", darkColor: "dark:text-blue-400 dark:bg-blue-500/12 dark:border-blue-500/25" },
    ],
  },
  {
    badge: "Dashboard owner",
    title: "Pantau order, omzet, produk, dan insight AI dari satu tempat.",
    description:
      "Sidebar, KPI real-time, chart, dan rekomendasi bisnis AI. Semua yang kamu butuhkan untuk mengelola kedai dengan efisien.",
    imageSrc: "/images/welcome/slide-analytics.png",
    metric: { label: "Omzet", value: "8,7jt", trend: "+18%" },
    icon: Store,
    bgLightFrom: "oklch(0.91 0.05 140)",
    bgLightVia: "oklch(0.96 0.025 135)",
    bgLightTo: "oklch(0.99 0.005 128.8)",
    bgDarkFrom: "oklch(0.18 0.05 140)",
    bgDarkVia: "oklch(0.14 0.03 130)",
    bgDarkTo: "oklch(0.11 0.018 128.8)",
    accent: "oklch(0.849 0.207 128.8)",
    features: [
      { name: "Sales KPI", label: "Ready", lightColor: "text-emerald-800 bg-emerald-500/8 border-emerald-500/20", darkColor: "dark:text-primary dark:bg-primary/12 dark:border-primary/25" },
      { name: "Menu Edit", label: "Ready", lightColor: "text-emerald-800 bg-emerald-500/8 border-emerald-500/20", darkColor: "dark:text-primary dark:bg-primary/12 dark:border-primary/25" },
      { name: "AI Coach", label: "Ready", lightColor: "text-emerald-800 bg-emerald-500/8 border-emerald-500/20", darkColor: "dark:text-primary dark:bg-primary/12 dark:border-primary/25" },
    ],
  },
  {
    badge: "Tim karyawan",
    title: "Karyawan join workspace dan fokus menangani pesanan.",
    description:
      "Staff bergabung dengan referral code dari owner, lalu langsung akses dashboard POS untuk memproses dan update status order.",
    imageSrc: "/images/welcome/slide-team.png",
    metric: { label: "Staff", value: "5", trend: "Online" },
    icon: BriefcaseBusiness,
    bgLightFrom: "oklch(0.90 0.04 280)",
    bgLightVia: "oklch(0.96 0.02 265)",
    bgLightTo: "oklch(0.99 0.005 128.8)",
    bgDarkFrom: "oklch(0.20 0.04 280)",
    bgDarkVia: "oklch(0.15 0.03 260)",
    bgDarkTo: "oklch(0.11 0.018 128.8)",
    accent: "oklch(0.78 0.12 280)",
    features: [
      { name: "KDS Console", label: "Ready", lightColor: "text-purple-800 bg-purple-500/8 border-purple-500/20", darkColor: "dark:text-purple-400 dark:bg-purple-500/12 dark:border-purple-500/25" },
      { name: "Staff Role", label: "Ready", lightColor: "text-purple-800 bg-purple-500/8 border-purple-500/20", darkColor: "dark:text-purple-400 dark:bg-purple-500/12 dark:border-purple-500/25" },
      { name: "Shift Stats", label: "Ready", lightColor: "text-purple-800 bg-purple-500/8 border-purple-500/20", darkColor: "dark:text-purple-400 dark:bg-purple-500/12 dark:border-purple-500/25" },
    ],
  },
];

export const welcomeRoles = [
  {
    title: "Customer",
    description: "Scan QR meja dan pesan menu.",
    meta: "Table ordering",
    path: "/customer/table/07",
    icon: QrCode,
  },
  {
    title: "Owner",
    description: "Pantau POS, menu, QR meja, dan AI insight.",
    meta: "Business dashboard",
    path: "/business",
    icon: Store,
  },
  {
    title: "Karyawan",
    description: "Gabung workspace dan update pesanan.",
    meta: "Staff access",
    path: "/employee/join",
    icon: UserRoundCheck,
  },
];

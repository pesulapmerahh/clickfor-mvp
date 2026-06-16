import type { PricingTier, Testimonial } from "@/types";

export const testimonials: Testimonial[] = [
  {
    name: "Anisa Rahma",
    role: "Pemilik",
    business: "Kedai Kopi Rindang",
    avatar: "A",
    quote:
      "Dari meja ke dapur semua otomatis. Karyawan saya nggak perlu bolak-balik ambil pesanan manual lagi. Omzet naik 30% dalam 2 bulan.",
  },
  {
    name: "Budi Santoso",
    role: "Owner",
    business: "Warung Nusantara Rasa",
    avatar: "B",
    quote:
      "Dashboard AI-nya beneran bantu. Saya tahu menu mana yang harus dipush sebelum jam makan siang. Game changer buat UMKM kecil kayak saya.",
  },
  {
    name: "Citra Dewi",
    role: "Manajer",
    business: "Bistro Senja Bandung",
    avatar: "C",
    quote:
      "QR meja bikin customer senang karena nggak perlu nunggu pelayan. Kita bisa fokus ke kualitas makanan, bukan ngurusin antrian order.",
  },
];

export const pricingTiers: PricingTier[] = [
  {
    name: "Starter",
    price: "Gratis",
    period: "selamanya",
    description: "Sempurna untuk mulai digitalisasi kedai kamu.",
    features: [
      "1 workspace",
      "Hingga 3 meja QR",
      "POS dasar",
      "Laporan harian",
      "Support via email",
    ],
    highlighted: false,
    cta: "Mulai gratis",
  },
  {
    name: "Pro",
    price: "Rp 299.000",
    period: "/bulan",
    description: "Untuk kedai yang serius tumbuh dengan data.",
    features: [
      "Unlimited workspace",
      "Unlimited meja QR",
      "POS + kasir lengkap",
      "AI insight & analitik",
      "Invite unlimited karyawan",
      "Priority support 24/7",
    ],
    highlighted: true,
    cta: "Coba 14 hari gratis",
  },
];

import type { PaymentCategory, PaymentMethod } from "@/types";

export const paymentCategories: PaymentCategory[] = [
  {
    id: "qris",
    label: "QRIS",
    icon: "qr",
    providers: ["QRIS"],
    description: "Scan QR dari semua e-wallet",
  },
  {
    id: "ewallet",
    label: "E-Wallet",
    icon: "wallet",
    providers: ["GoPay", "OVO", "DANA", "ShopeePay", "AstraPay"],
    description: "GoPay, OVO, DANA, dan lainnya",
  },
  {
    id: "va",
    label: "Virtual Account",
    icon: "bank",
    providers: ["BCA", "BNI", "BRI", "Mandiri", "BSI", "Bank Sampoerna"],
    description: "Transfer ke nomor VA bank",
  },
  {
    id: "credit",
    label: "Kartu Kredit",
    icon: "card",
    providers: ["Visa", "Mastercard", "JCB", "Amex"],
    description: "Visa, Mastercard, JCB",
  },
  {
    id: "retail",
    label: "Retail Outlet",
    icon: "store",
    providers: ["Alfamart", "Indomaret", "Alfamidi", "Dan+Dan"],
    description: "Bayar di minimarket terdekat",
  },
  {
    id: "direct",
    label: "Direct Debit",
    icon: "debit",
    providers: ["BRI Direct Debit", "Mandiri Debit"],
    description: "Langsung dari rekening tabungan",
  },
  {
    id: "paylater",
    label: "PayLater",
    icon: "later",
    providers: ["Kredivo", "Atome", "Indodana", "Akulaku"],
    description: "Beli sekarang, bayar nanti",
  },
  {
    id: "cashier",
    label: "Bayar di kasir",
    icon: "cash",
    providers: ["Tunai", "QRIS kasir", "Debit kasir"],
    description: "Order masuk ke POS, bayar saat ambil",
  },
];

export const paymentMethods: PaymentMethod[] = [
  { id: "qris", label: "QRIS", description: "Scan QRIS dari semua e-wallet" },
  { id: "ewallet", label: "E-wallet", description: "GoPay, OVO, DANA, ShopeePay" },
  { id: "va", label: "Virtual Account", description: "Transfer bank BCA, BNI, Mandiri" },
  { id: "cashier", label: "Bayar di kasir", description: "Order masuk POS, bayar langsung" },
];

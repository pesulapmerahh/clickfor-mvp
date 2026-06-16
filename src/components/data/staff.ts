import type { StaffMember } from "@/types";

export const staffMembers: StaffMember[] = [
  {
    id: "staff-01",
    name: "Nadia Putri",
    role: "Supervisor",
    shift: "10.00 - 18.00",
    status: "Online",
    lastActivity: "Review queue meja 07",
    access: ["Pesanan", "Katalog", "Laporan"],
  },
  {
    id: "staff-02",
    name: "Raka Pratama",
    role: "Kasir",
    shift: "12.00 - 20.00",
    status: "Online",
    lastActivity: "Settlement QRIS",
    access: ["POS", "Pembayaran", "Pickup"],
  },
  {
    id: "staff-03",
    name: "Sari Lestari",
    role: "Dapur",
    shift: "14.00 - 22.00",
    status: "Online",
    lastActivity: "Update order siap",
    access: ["KDS", "Status order"],
  },
  {
    id: "staff-04",
    name: "Bagas Arya",
    role: "Kasir",
    shift: "16.00 - 23.00",
    status: "Break",
    lastActivity: "Tambah order walk-in",
    access: ["POS", "Meja", "Pickup"],
  },
  {
    id: "staff-05",
    name: "Citra Dewi",
    role: "Owner",
    shift: "Full access",
    status: "Offline",
    lastActivity: "Cek AI insight",
    access: ["Semua modul", "Role access", "Billing"],
  },
];

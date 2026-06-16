import { z } from "zod";

export const catalogSchema = z.object({
  name: z.string().min(3, "Nama menu minimal 3 karakter."),
  category: z.enum(["makanan", "minuman", "snack", "paket"]),
  price: z.number().min(1000, "Harga minimal Rp 1.000."),
  status: z.enum(["Aktif", "Draft"]),
});

export const discountSchema = z.object({
  name: z.string().min(4, "Nama campaign wajib diisi."),
  discountType: z.enum(["Persentase", "Nominal", "Bundling"]),
  value: z.number().min(1, "Nilai promo harus lebih dari 0."),
  period: z.string().min(3, "Periode wajib diisi."),
});

export const taxSchema = z.object({
  tax: z.number().min(0).max(25),
  service: z.number().min(0).max(20),
  rounding: z.number().min(0).max(1000),
});

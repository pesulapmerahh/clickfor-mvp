export type OrderStatus = "baru" | "diproses" | "siap" | "selesai";

export type DemoOrder = {
  id: string;
  table: string;
  customer: string;
  items: string;
  total: number;
  payment: string;
  status: OrderStatus;
  minutes: number;
};

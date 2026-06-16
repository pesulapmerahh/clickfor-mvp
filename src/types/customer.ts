import type { MenuItem } from "./menu";

export type CustomerCartItem = {
  item: MenuItem;
  quantity: number;
  note: string;
};

export type PersistedCartEntry = {
  itemId?: unknown;
  item?: unknown;
  quantity?: unknown;
  note?: unknown;
};

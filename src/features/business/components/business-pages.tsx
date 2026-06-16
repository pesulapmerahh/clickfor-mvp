"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "motion/react";
import { useForm } from "react-hook-form";
import {
  Banknote,
  Bell,
  Brain,
  CalendarDays,
  CheckCircle2,
  CircleDollarSign,
  Clock3,
  CreditCard,
  Delete,
  Edit3,
  Minus,
  PackageCheck,
  Percent,
  Plus,
  QrCode,
  ReceiptText,
  Save,
  Send,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Tag,
  TrendingUp,
  UsersRound,
  WalletCards,
} from "lucide-react";

import {
  Badge,
  Button,
  Card,
  Input,
  LinkButton,
  StatusPill,
  Textarea,
} from "@/components/ui";
import {
  aiInsights,
  analyticsQuickPrompts,
  businessCategories,
  chartPoints,
  demoOrders,
  menuItems,
  metrics,
  paymentMethods,
  staffMembers,
  tables,
} from "@/components/data";
import { catalogSchema, discountSchema, taxSchema } from "@/features/business/schemas";
import { cn, formatRupiah } from "@/lib/utils";
import type {
  CartItem,
  CatalogFormData,
  DemoOrder,
  DiscountFormData,
  MenuCategory,
  MenuItem,
  TaxFormData,
} from "@/types";

function ModuleHero({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <section className="mb-6 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <Badge className="mb-4 h-7 bg-primary/15 px-3 text-primary">{eyebrow}</Badge>
          <h1 className="font-commune text-3xl leading-tight sm:text-5xl">{title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
            {description}
          </p>
        </div>
        {action}
      </div>
    </section>
  );
}

function KpiGrid() {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric, index) => {
        const negative = metric.delta.startsWith("-");
        return (
          <Card key={metric.label} className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">{metric.label}</p>
                <p className="mt-3 font-commune text-3xl leading-none">{metric.value}</p>
              </div>
              <span
                className={cn(
                  "rounded-full px-2 py-1 text-xs font-semibold",
                  negative
                    ? "bg-red-500/10 text-red-500"
                    : "bg-emerald-500/10 text-emerald-500"
                )}
              >
                {metric.delta}
              </span>
            </div>
            <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-muted">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${70 + index * 6}%` }}
                transition={{ duration: 0.8, delay: index * 0.08 }}
                className="h-full rounded-full bg-primary"
              />
            </div>
          </Card>
        );
      })}
    </section>
  );
}

function RevenueChart({ compact = false }: { compact?: boolean }) {
  const coords = chartPoints.map((v, i) => ({
    x: i * (900 / (chartPoints.length - 1)),
    y: 230 - v * 2,
  }));
  const line = coords.map((p) => `${p.x},${p.y}`).join(" ");
  const area = [`0,240`, ...coords.map((p) => `${p.x},${p.y}`), `900,240`].join(" ");

  return (
    <Card className="overflow-hidden p-5">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="font-semibold">Revenue Chart</p>
          <p className="text-sm text-muted-foreground">Total order 28 hari terakhir</p>
        </div>
        <div className="grid grid-cols-2 gap-5 text-right">
          <div>
            <p className="text-xs text-muted-foreground">Dine-in</p>
            <p className="font-commune text-2xl">12.480</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">QR Order</p>
            <p className="font-commune text-2xl">16.832</p>
          </div>
        </div>
      </div>
      <svg viewBox="0 0 900 260" className={cn("w-full", compact ? "h-48" : "h-72")}>
        {Array.from({ length: 6 }).map((_, i) => (
          <line
            key={i}
            x1="0"
            x2="900"
            y1={40 + i * 36}
            y2={40 + i * 36}
            stroke="currentColor"
            strokeOpacity="0.08"
          />
        ))}
        <defs>
          <linearGradient id="owner-chart-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.849 0.207 128.8)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="oklch(0.849 0.207 128.8)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.polygon
          points={area}
          fill="url(#owner-chart-fill)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        />
        <motion.polyline
          points={line}
          fill="none"
          stroke="oklch(0.849 0.207 128.8)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1 }}
        />
      </svg>
    </Card>
  );
}

function LiveOrderQueue({ focus = false }: { focus?: boolean }) {
  const [orders, setOrders] = useState<DemoOrder[]>(demoOrders);
  const [filter, setFilter] = useState<DemoOrder["status"] | "semua">("semua");

  const filtered = filter === "semua" ? orders : orders.filter((order) => order.status === filter);

  function advanceOrder(id: string) {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== id) return order;
        const status: DemoOrder["status"] =
          order.status === "baru"
            ? "diproses"
            : order.status === "diproses"
              ? "siap"
              : order.status === "siap"
                ? "selesai"
                : "selesai";
        return { ...order, status };
      })
    );
  }

  return (
    <Card className="p-5">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Live queue</p>
          <h2 className="font-commune text-3xl">{filtered.length} aktif</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {(["semua", "baru", "diproses", "siap"] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-semibold capitalize transition",
                filter === status
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:text-foreground"
              )}
            >
              {status}
            </button>
          ))}
        </div>
      </div>
      <div className={cn("space-y-3 overflow-auto pr-1", focus ? "max-h-[620px]" : "max-h-[430px]")}>
        {filtered.map((order) => (
          <div key={order.id} className="rounded-xl border border-border bg-background p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-bold">
                  {order.id} <span className="text-muted-foreground">- Meja {order.table}</span>
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {order.customer} - {order.items}
                </p>
              </div>
              <StatusPill status={order.status} />
            </div>
            <div className="mt-4 flex items-center justify-between gap-3">
              <div>
                <p className="font-semibold">{formatRupiah(order.total)}</p>
                <p className="text-xs text-muted-foreground">
                  {order.payment} - {order.minutes} menit
                </p>
              </div>
              <Button
                type="button"
                className="h-9"
                disabled={order.status === "selesai"}
                onClick={() => advanceOrder(order.id)}
              >
                Advance
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function CatalogEditor({ dense = false }: { dense?: boolean }) {
  const [items, setItems] = useState<MenuItem[]>(menuItems);
  const [query, setQuery] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CatalogFormData>({
    resolver: zodResolver(catalogSchema),
    defaultValues: {
      name: "Es Kopi Pandan",
      category: "minuman",
      price: 24000,
      status: "Aktif",
    },
  });

  const visibleItems = items.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  function submitCatalog(data: CatalogFormData) {
    if (editingId) {
      setItems((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                name: data.name,
                category: data.category,
                price: data.price,
                tags: data.status === "Aktif" ? ["Aktif"] : ["Draft"],
              }
            : item
        )
      );
      setEditingId(null);
    } else {
      setItems((prev) => [
        {
          ...prev[0],
          id: `${data.name.toLowerCase().replace(/\s+/g, "-")}-${prev.length}`,
          name: data.name,
          category: data.category,
          price: data.price,
          tags: [data.status],
          popular: false,
        },
        ...prev,
      ]);
    }
    reset({ name: "", category: "minuman", price: 24000, status: "Aktif" });
  }

  function editItem(item: MenuItem) {
    setEditingId(item.id);
    reset({
      name: item.name,
      category: item.category,
      price: item.price,
      status: item.tags.includes("Draft") ? "Draft" : "Aktif",
    });
  }

  function duplicateItem(item: MenuItem) {
    setItems((prev) => [
      {
        ...item,
        id: `${item.id}-copy-${prev.length}`,
        name: `${item.name} Copy`,
        tags: ["Draft"],
      },
      ...prev,
    ]);
  }

  return (
    <Card className="overflow-hidden p-5">
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Produk/menu</p>
          <h2 className="font-commune text-3xl">Katalog aktif</h2>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            Atur menu yang tampil di QR meja dan POS. Semua perubahan langsung terlihat di daftar kerja.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2 rounded-xl bg-muted p-2 text-center text-xs">
          <div className="rounded-lg bg-background p-2">
            <p className="font-commune text-xl">{items.length}</p>
            <p className="text-muted-foreground">Menu</p>
          </div>
          <div className="rounded-lg bg-background p-2">
            <p className="font-commune text-xl">{items.filter((item) => item.popular).length}</p>
            <p className="text-muted-foreground">Favorit</p>
          </div>
          <div className="rounded-lg bg-background p-2">
            <p className="font-commune text-xl">94%</p>
            <p className="text-muted-foreground">Stok</p>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit(submitCatalog)}
        className="mb-5 grid gap-3 rounded-2xl border border-border bg-background p-4 md:grid-cols-[1.3fr_0.8fr_0.8fr_0.7fr_auto]"
      >
        <label className="text-xs font-semibold text-muted-foreground">
          Nama menu
          <Input className="mt-1" placeholder="Nama menu" {...register("name")} />
          {errors.name ? <span className="mt-1 block text-red-500">{errors.name.message}</span> : null}
        </label>
        <label className="text-xs font-semibold text-muted-foreground">
          Kategori
          <select
            className="mt-1 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none"
            {...register("category")}
          >
            <option value="makanan">Makanan</option>
            <option value="minuman">Minuman</option>
            <option value="snack">Snack</option>
            <option value="paket">Paket</option>
          </select>
        </label>
        <label className="text-xs font-semibold text-muted-foreground">
          Harga
          <Input className="mt-1" type="number" {...register("price", { valueAsNumber: true })} />
          {errors.price ? <span className="mt-1 block text-red-500">{errors.price.message}</span> : null}
        </label>
        <label className="text-xs font-semibold text-muted-foreground">
          Status
          <select
            className="mt-1 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none"
            {...register("status")}
          >
            <option value="Aktif">Aktif</option>
            <option value="Draft">Draft</option>
          </select>
        </label>
        <Button type="submit" className="mt-auto h-10">
          {editingId ? <Save className="size-4" /> : <Plus className="size-4" />}
          {editingId ? "Simpan" : "Tambah"}
        </Button>
      </form>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cari menu..."
          className="sm:max-w-xs"
        />
        <Badge className="h-7 bg-primary/15 text-primary">
          <PackageCheck className="size-3" />
          Sinkron ke QR & POS
        </Badge>
      </div>

      <div className={cn("grid gap-3 overflow-auto pr-1", dense ? "max-h-[300px]" : "max-h-[620px]")}>
        {visibleItems.map((item, index) => (
          <div
            key={`${item.id}-${index}`}
            className="grid gap-3 rounded-xl border border-border bg-background p-4 sm:grid-cols-[1fr_auto] sm:items-center"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="truncate text-sm font-semibold">{item.name}</p>
                <Badge className="h-6 bg-primary/15 text-primary">{item.category}</Badge>
                <Badge
                  className={cn(
                    "h-6",
                    item.tags.includes("Draft")
                      ? "bg-amber-500/15 text-amber-500"
                      : "bg-emerald-500/15 text-emerald-500"
                  )}
                >
                  {item.tags.includes("Draft") ? "Draft" : "Aktif"}
                </Badge>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {formatRupiah(item.price)} - estimasi {item.prepTime} menit - stok {96 - (index % 5) * 7}%
              </p>
            </div>
            <div className="flex flex-wrap gap-2 sm:justify-end">
              <Button type="button" tone="outline" className="h-9" onClick={() => editItem(item)}>
                <Edit3 className="size-4" />
                Edit
              </Button>
              <Button type="button" tone="secondary" className="h-9" onClick={() => duplicateItem(item)}>
                Duplicate
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function QrTableGrid({ compact = false }: { compact?: boolean }) {
  return (
    <Card className="p-5">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground">QR meja</p>
          <h2 className="font-commune text-3xl">Tabletop</h2>
        </div>
        <QrCode className="size-5 text-primary" />
      </div>
      <div className={cn("grid gap-3", compact ? "grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-4")}>
        {tables.map((table) => (
          <Link
            key={table}
            href={`/customer/table/${table}`}
            className="rounded-xl border border-border bg-background p-4 transition hover:border-primary hover:bg-primary/5"
          >
            <div className="grid size-10 grid-cols-4 gap-0.5 rounded-lg bg-white p-1">
              {Array.from({ length: 16 }).map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    "rounded-[2px]",
                    (i + Number(table)) % 3 === 0 ? "bg-primary" : "bg-zinc-900"
                  )}
                />
              ))}
            </div>
            <p className="mt-3 font-semibold">Meja {table}</p>
            <p className="text-xs text-muted-foreground">/customer/table/{table}</p>
          </Link>
        ))}
      </div>
    </Card>
  );
}

function InviteCard() {
  return (
    <Card className="overflow-hidden p-5">
      <div className="mb-5 flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Workspace</p>
          <h2 className="font-commune text-3xl">Invite staff</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Pantau akses tim, shift, dan aktivitas terakhir dari satu panel.
          </p>
        </div>
        <UsersRound className="size-5 text-primary" />
      </div>
      <div className="rounded-2xl border border-primary/25 bg-primary/10 p-4">
        <p className="text-sm text-muted-foreground">Referral code</p>
        <p className="mt-1 font-mono text-2xl font-bold tracking-[0.12em] text-primary">
          CF-WRK-2407
        </p>
      </div>
      <div className="mt-4 grid gap-3">
        {staffMembers.map((staff) => (
          <div key={staff.id} className="rounded-xl border border-border bg-background p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex min-w-0 gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/15 font-commune text-primary">
                  {staff.name.slice(0, 1)}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-semibold">{staff.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {staff.role} - {staff.shift}
                  </p>
                </div>
              </div>
              <Badge
                className={cn(
                  "h-6",
                  staff.status === "Online" && "bg-emerald-500/15 text-emerald-500",
                  staff.status === "Break" && "bg-amber-500/15 text-amber-500",
                  staff.status === "Offline" && "bg-zinc-500/15 text-zinc-500"
                )}
              >
                {staff.status}
              </Badge>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{staff.lastActivity}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {staff.access.map((access) => (
                <span key={access} className="rounded-full bg-muted px-2.5 py-1 text-xs">
                  {access}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <LinkButton href="/employee/join" className="mt-5 w-full">
        Buka portal staff
      </LinkButton>
    </Card>
  );
}

function AiInsightCard() {
  return (
    <Card className="p-5">
      <div className="mb-4 flex items-center gap-2">
        <Sparkles className="size-5 text-primary" />
        <h2 className="font-commune text-3xl">AI Insight</h2>
      </div>
      <div className="space-y-3">
        {aiInsights.map((insight) => (
          <div key={insight} className="rounded-xl border border-border bg-background p-4 text-sm">
            {insight}
          </div>
        ))}
      </div>
    </Card>
  );
}

export function BusinessHomePage() {
  return (
    <div className="space-y-6">
      <ModuleHero
        eyebrow="Command Center"
        title="Prompt. Analisis. Buat Strategi."
        description="Jalankan operasional kedai dari pesanan QR, POS kasir, katalog, staff, sampai laporan harian dalam satu workspace clickfor.run."
        action={
          <div className="flex flex-wrap gap-2">
            <LinkButton href="/business/pos">
              <CircleDollarSign className="size-4" />
              POS Kasir
            </LinkButton>
            <LinkButton href="/business/tables" tone="secondary">
              <QrCode className="size-4" />
              QR Meja
            </LinkButton>
          </div>
        }
      />
      <KpiGrid />
      <div className="grid gap-6 xl:grid-cols-[1fr_0.55fr]">
        <RevenueChart />
        <LiveOrderQueue />
      </div>
      <div className="grid gap-6 xl:grid-cols-3">
        <CatalogEditor dense />
        <QrTableGrid compact />
        <InviteCard />
      </div>
      <AiInsightCard />
    </div>
  );
}

export function BusinessOrdersPage() {
  return (
    <div className="space-y-6">
      <ModuleHero
        eyebrow="Pesanan"
        title="Queue meja, kasir, dan pickup bergerak realtime."
        description="Tim kasir dan dapur bisa melihat status pembayaran, nomor meja, durasi tunggu, dan menekan advance untuk memindahkan pesanan ke tahap berikutnya."
      />
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <LiveOrderQueue focus />
        <div className="space-y-4">
          {[
            ["Meja aktif", "8 meja", QrCode],
            ["Rata-rata tunggu", "09m 42s", Clock3],
            ["Pembayaran masuk", "Rp 7.420.000", WalletCards],
          ].map(([label, value, Icon]) => (
            <Card key={label as string} className="p-5">
              <Icon className="mb-4 size-5 text-primary" />
              <p className="text-sm text-muted-foreground">{label as string}</p>
              <p className="mt-2 font-commune text-3xl">{value as string}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BusinessProductsPage() {
  const totals = useMemo(
    () => [
      ["Total menu", menuItems.length.toString()],
      ["Menu favorit", menuItems.filter((item) => item.popular).length.toString()],
      ["Kategori aktif", "4"],
      ["Stok aman", "94%"],
    ],
    []
  );

  return (
    <div className="space-y-6">
      <ModuleHero
        eyebrow="Produk"
        title="Kelola menu, kategori, promo, dan pajak dari satu area."
        description="Produk menjadi pusat konfigurasi yang menyambungkan menu QR customer, POS kasir, dan laporan margin harian."
      />
      <div className="grid gap-4 md:grid-cols-4">
        {totals.map(([label, value]) => (
          <Card key={label} className="p-5">
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-3 font-commune text-3xl">{value}</p>
          </Card>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {[
          ["/business/products/catalog", "Katalog Menu", "Atur nama, harga, kategori, dan status menu."],
          ["/business/products/discounts", "Diskon", "Buat bundling makan siang dan promo jam sepi."],
          ["/business/products/taxes", "Pajak", "Kelola PPN, service fee, dan breakdown transaksi."],
        ].map(([href, title, description]) => (
          <Link key={href} href={href} className="rounded-xl border border-border bg-card p-5 transition hover:border-primary hover:bg-primary/5">
            <Tag className="mb-8 size-5 text-primary" />
            <h2 className="font-commune text-3xl">{title}</h2>
            <p className="mt-3 text-sm text-muted-foreground">{description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function BusinessCatalogPage() {
  return (
    <div className="space-y-6">
      <ModuleHero
        eyebrow="Katalog"
        title="Menu siap tampil di QR meja dan POS kasir."
        description="Tambah item, cek harga, dan jaga status menu tetap aktif sebelum shift ramai dimulai."
      />
      <CatalogEditor />
    </div>
  );
}

export function BusinessDiscountsPage() {
  const [campaigns, setCampaigns] = useState([
    {
      name: "Lunch Rush Bundle",
      period: "11.00 - 14.00",
      discountType: "Bundling",
      value: 18,
      status: "Aktif",
      description: "Paket rice bowl + minuman untuk jam makan siang.",
    },
    {
      name: "Happy Hour Kopi",
      period: "15.00 - 17.00",
      discountType: "Persentase",
      value: 20,
      status: "Terjadwal",
      description: "Dorong transaksi kopi saat traffic turun.",
    },
    {
      name: "Weekend Tabletop",
      period: "Sabtu - Minggu",
      discountType: "Nominal",
      value: 12000,
      status: "Aktif",
      description: "Voucher khusus meja 07 dan 08.",
    },
  ]);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DiscountFormData>({
    resolver: zodResolver(discountSchema),
    defaultValues: {
      name: "Promo Menu Baru",
      discountType: "Persentase",
      value: 15,
      period: "18.00 - 20.00",
    },
  });

  function submitDiscount(data: DiscountFormData) {
    setCampaigns((prev) => [
      {
        ...data,
        status: "Aktif",
        description:
          data.discountType === "Bundling"
            ? "Bundling otomatis tampil sebagai rekomendasi meja."
            : "Campaign aktif di QR menu dan POS kasir.",
      },
      ...prev,
    ]);
    reset({ name: "", discountType: "Persentase", value: 10, period: "" });
  }

  return (
    <div className="space-y-6">
      <ModuleHero
        eyebrow="Diskon"
        title="Promo dan bundling yang langsung nyambung ke katalog."
        description="Buat campaign untuk mendorong menu favorit, mengisi jam sepi, dan menjaga average order value."
      />
      <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
        <Card className="p-5">
          <div className="mb-5 flex items-center gap-2">
            <Percent className="size-5 text-primary" />
            <h2 className="font-commune text-3xl">Campaign builder</h2>
          </div>
          <form onSubmit={handleSubmit(submitDiscount)} className="space-y-4">
            <label className="block text-xs font-semibold text-muted-foreground">
              Nama promo
              <Input className="mt-1" {...register("name")} />
              {errors.name ? <span className="mt-1 block text-red-500">{errors.name.message}</span> : null}
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-xs font-semibold text-muted-foreground">
                Tipe
                <select
                  className="mt-1 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none"
                  {...register("discountType")}
                >
                  <option value="Persentase">Persentase</option>
                  <option value="Nominal">Nominal</option>
                  <option value="Bundling">Bundling</option>
                </select>
              </label>
              <label className="block text-xs font-semibold text-muted-foreground">
                Nilai
                <Input className="mt-1" type="number" {...register("value", { valueAsNumber: true })} />
                {errors.value ? <span className="mt-1 block text-red-500">{errors.value.message}</span> : null}
              </label>
            </div>
            <label className="block text-xs font-semibold text-muted-foreground">
              Periode
              <Input className="mt-1" {...register("period")} />
              {errors.period ? <span className="mt-1 block text-red-500">{errors.period.message}</span> : null}
            </label>
            <Textarea
              readOnly
              value="Campaign akan tampil di QR menu, POS, dan insight AI saat performanya cukup kuat."
              className="min-h-20 resize-none text-muted-foreground"
            />
            <Button type="submit" className="w-full">
              <Plus className="size-4" />
              Aktifkan promo
            </Button>
          </form>
        </Card>

        <div className="grid gap-4 lg:grid-cols-2">
          {campaigns.map((campaign, index) => (
            <Card key={`${campaign.name}-${index}`} className="relative overflow-hidden p-5">
              <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-primary/10" />
              <div className="relative">
                <Badge className="mb-8 bg-primary/15 text-primary">{campaign.status}</Badge>
                <h2 className="font-commune text-3xl">{campaign.name}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{campaign.period}</p>
                <p className="mt-4 text-sm">{campaign.description}</p>
                <div className="mt-6 grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="rounded-lg bg-muted p-3">
                    <p className="font-commune text-xl">{campaign.discountType}</p>
                    <p className="text-muted-foreground">Tipe</p>
                  </div>
                  <div className="rounded-lg bg-muted p-3">
                    <p className="font-commune text-xl">
                      {campaign.discountType === "Nominal"
                        ? formatRupiah(campaign.value)
                        : `${campaign.value}%`}
                    </p>
                    <p className="text-muted-foreground">Nilai</p>
                  </div>
                  <div className="rounded-lg bg-muted p-3">
                    <p className="font-commune text-xl">{86 - index * 7}%</p>
                    <p className="text-muted-foreground">Lift</p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BusinessTaxesPage() {
  const [taxConfig, setTaxConfig] = useState({ tax: 10, service: 5, rounding: 0 });
  const subtotal = 274000;
  const tax = Math.round(subtotal * (taxConfig.tax / 100));
  const service = Math.round(subtotal * (taxConfig.service / 100));
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TaxFormData>({
    resolver: zodResolver(taxSchema),
    defaultValues: taxConfig,
  });

  function submitTax(data: TaxFormData) {
    setTaxConfig(data);
  }

  return (
    <div className="space-y-6">
      <ModuleHero
        eyebrow="Pajak"
        title="Pajak dan service fee transparan di setiap checkout."
        description="Breakdown biaya membantu kasir, customer, dan owner melihat total transaksi dengan jelas."
      />
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Card className="p-5">
          <div className="mb-5 flex items-center gap-2">
            <ReceiptText className="size-5 text-primary" />
            <h2 className="font-commune text-3xl">Konfigurasi biaya</h2>
          </div>
          <form onSubmit={handleSubmit(submitTax)} className="space-y-4">
            {[
              ["tax", "PPN", "%"],
              ["service", "Service fee", "%"],
              ["rounding", "Pembulatan", "Rp"],
            ].map(([field, label, suffix]) => (
              <label key={field} className="block text-xs font-semibold text-muted-foreground">
                {label}
                <div className="mt-1 flex items-center gap-2">
                  <Input type="number" {...register(field as keyof TaxFormData, { valueAsNumber: true })} />
                  <span className="min-w-10 rounded-lg bg-muted px-3 py-2 text-center text-sm">{suffix}</span>
                </div>
                {errors[field as keyof TaxFormData] ? (
                  <span className="mt-1 block text-red-500">Nilai di luar batas yang diizinkan.</span>
                ) : null}
              </label>
            ))}
            <Button type="submit" className="w-full">
              <Save className="size-4" />
              Simpan konfigurasi
            </Button>
          </form>
          <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs">
            <div className="rounded-xl bg-muted p-3">
              <p className="font-commune text-2xl">{taxConfig.tax}%</p>
              <p className="text-muted-foreground">PPN</p>
            </div>
            <div className="rounded-xl bg-muted p-3">
              <p className="font-commune text-2xl">{taxConfig.service}%</p>
              <p className="text-muted-foreground">Service</p>
            </div>
            <div className="rounded-xl bg-muted p-3">
              <p className="font-commune text-2xl">{taxConfig.rounding}</p>
              <p className="text-muted-foreground">Round</p>
            </div>
          </div>
        </Card>
        <Card className="overflow-hidden p-5">
          <div className="rounded-2xl border border-border bg-background p-5">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="font-commune text-3xl">Receipt preview</h2>
                <p className="text-sm text-muted-foreground">Meja 07 - QR order</p>
              </div>
              <Badge className="bg-primary/15 text-primary">Live</Badge>
            </div>
            <div className="space-y-4 text-sm">
              {[
                ["Rice Bowl Ayam Sambal Matah", 32000],
                ["Kopi Susu Aren", 22000],
                ["Paket Duo Hemat", 92000],
                ["Truffle Fries", 28000],
                ["Ayam Bakar Madu", 42000],
                ["Matcha Cream Latte", 26000],
              ].map(([label, value]) => (
                <div key={label as string} className="flex justify-between">
                  <span className="text-muted-foreground">{label as string}</span>
                  <span>{formatRupiah(value as number)}</span>
                </div>
              ))}
              <div className="border-t border-border pt-4">
                {[
                  ["Subtotal", subtotal],
                  [`PPN ${taxConfig.tax}%`, tax],
                  [`Service fee ${taxConfig.service}%`, service],
                  ["Pembulatan", taxConfig.rounding],
                ].map(([label, value]) => (
                  <div key={label as string} className="mt-2 flex justify-between">
                    <span className="text-muted-foreground">{label as string}</span>
                    <span className="font-semibold">{formatRupiah(value as number)}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-xl bg-primary p-4 text-primary-foreground">
                <div className="flex justify-between">
                  <span className="font-semibold">Total dibayar</span>
                  <span className="font-commune text-3xl">
                    {formatRupiah(subtotal + tax + service + taxConfig.rounding)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

export function BusinessBillingPage() {
  return (
    <div className="space-y-6">
      <ModuleHero
        eyebrow="Tagihan"
        title="Settlement QRIS, e-wallet, VA, dan kasir dalam satu laporan."
        description="Pantau kanal pembayaran, biaya operasional, dan nominal yang siap dicairkan dari dashboard owner."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          ["QRIS", "Rp 3.840.000", QrCode],
          ["E-wallet", "Rp 2.120.000", WalletCards],
          ["Virtual Account", "Rp 940.000", CreditCard],
          ["Kasir", "Rp 1.180.000", Banknote],
        ].map(([label, value, Icon]) => (
          <Card key={label as string} className="p-5">
            <Icon className="mb-6 size-5 text-primary" />
            <p className="text-sm text-muted-foreground">{label as string}</p>
            <p className="mt-2 font-commune text-3xl">{value as string}</p>
          </Card>
        ))}
      </div>
      <Card className="p-5">
        <h2 className="font-commune text-3xl">Operating costs</h2>
        <div className="mt-5 space-y-3">
          {[
            ["Bahan baku", "Rp 1.260.000"],
            ["Payment fee", "Rp 184.000"],
            ["Staff shift", "Rp 640.000"],
            ["Maintenance", "Rp 96.000"],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between rounded-xl bg-muted p-4">
              <span>{label}</span>
              <span className="font-semibold">{value}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export function BusinessAnalyticsPage() {
  const [prompt, setPrompt] = useState("");
  return (
    <div className="space-y-6">
      <ModuleHero
        eyebrow="Analisa"
        title="Tanya data operasional, lalu ubah jadi strategi."
        description="Analisa penjualan, waktu prep, menu favorit, dan biaya harian dengan rekomendasi yang mudah dijalankan."
      />
      <Card className="overflow-hidden border-primary/20 bg-linear-to-br from-primary/15 via-card to-card p-5">
        <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <Brain className="size-5 text-primary" />
              <p className="font-semibold">AI strategy prompt</p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Input
                value={prompt}
                onChange={(event) => setPrompt(event.target.value)}
                placeholder="Tanya: menu mana yang harus dipush malam ini?"
                className="h-12 bg-background/80"
              />
              <Button type="button" className="h-12 sm:w-36">
                <Send className="size-4" />
                Analisis
              </Button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {analyticsQuickPrompts.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setPrompt(item)}
                  className="rounded-full border border-border bg-background/75 px-3 py-1.5 text-xs font-medium text-muted-foreground transition hover:border-primary hover:text-foreground"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            {[
              ["AI Confidence", "94%"],
              ["Margin Lift", "+12%"],
              ["Action Queue", "7"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-border bg-background/80 p-4">
                <p className="font-commune text-2xl">{value}</p>
                <p className="mt-1 text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <div className="space-y-6">
          <RevenueChart />
          <Card className="p-5">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <h2 className="font-commune text-3xl">Jam ramai & kapasitas dapur</h2>
                <p className="text-sm text-muted-foreground">Heatmap rekomendasi staffing hari ini</p>
              </div>
              <CalendarDays className="size-5 text-primary" />
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {[
                ["10", 32],
                ["11", 48],
                ["12", 92],
                ["13", 88],
                ["14", 54],
                ["18", 74],
                ["19", 96],
              ].map(([hour, score]) => (
                <div key={hour} className="rounded-xl border border-border bg-background p-3">
                  <p className="text-xs text-muted-foreground">{hour}.00</p>
                  <div className="mt-3 h-24 overflow-hidden rounded-lg bg-muted">
                    <div
                      className="mt-auto rounded-lg bg-primary"
                      style={{ height: `${score}%` }}
                    />
                  </div>
                  <p className="mt-2 text-sm font-semibold">{score}% load</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
        <div className="space-y-6">
          <AiInsightCard />
          <Card className="p-5">
            <div className="mb-5 flex items-center gap-2">
              <TrendingUp className="size-5 text-primary" />
              <h2 className="font-commune text-3xl">Profit matrix</h2>
            </div>
            <div className="space-y-3">
              {[
                ["Kopi Susu Aren", "Margin tinggi", "+22% demand", "Push"],
                ["Paket Duo Hemat", "AOV tinggi", "+14% repeat", "Bundle"],
                ["Ramen Kari", "Prep lambat", "12m avg", "Siapkan stok"],
                ["Truffle Fries", "Attach rate", "31% pairing", "Upsell"],
              ].map(([menu, margin, signal, action]) => (
                <div key={menu} className="rounded-xl border border-border bg-background p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold">{menu}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{margin} - {signal}</p>
                    </div>
                    <Badge className="bg-primary/15 text-primary">{action}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

export function BusinessAiPage() {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Saya sudah membaca performa Kedai Nusantara hari ini. Omzet naik 18,2%, tapi prep time ramen mulai menekan kapasitas dapur di jam 19.00.",
    },
    {
      role: "user",
      text: "Buat strategi omzet untuk shift malam ini.",
    },
    {
      role: "assistant",
      text: "Prioritaskan Kopi Susu Aren dan Paket Duo Hemat. Buat bundle dengan Truffle Fries, aktifkan reminder stok ramen, dan tambah satu kasir di area QR meja 07-08.",
    },
  ]);

  function submitPrompt() {
    const value = prompt.trim();
    if (!value) return;
    setMessages((prev) => [
      ...prev,
      { role: "user", text: value },
      {
        role: "assistant",
        text: "Rekomendasi siap: push menu margin tinggi, siapkan stok untuk item prep lambat, dan arahkan staff kasir untuk mempercepat pickup order QR.",
      },
    ]);
    setPrompt("");
  }

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-129px)] max-w-6xl flex-col">
      <section className="flex flex-1 flex-col items-center justify-center py-8 text-center sm:py-12">
        <Badge className="mb-5 h-7 bg-primary/15 px-3 text-primary">
          <Brain className="size-3" />
          AI Business Copilot
        </Badge>
        <h1 className="font-commune text-4xl leading-tight sm:text-6xl">
          Prompt. Analisis. Buat Strategi.
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
          Tanyakan apa pun tentang omzet, menu, stok, staff, dan operasional. Jawaban dibuat sebagai action plan yang bisa langsung dijalankan.
        </p>

        <Card className="mt-8 w-full max-w-3xl overflow-hidden border-primary/20 bg-card/90 shadow-xl shadow-primary/5">
          <div className="max-h-80 space-y-4 overflow-auto p-4 text-left sm:p-5">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={cn(
                  "flex gap-3",
                  message.role === "user" && "justify-end"
                )}
              >
                {message.role === "assistant" ? (
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                    <Brain className="size-4" />
                  </span>
                ) : null}
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6",
                    message.role === "assistant"
                      ? "border border-border bg-background"
                      : "bg-primary text-primary-foreground"
                  )}
                >
                  {message.text}
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-border bg-background/75 p-3">
            <div className="flex items-center gap-2">
              <Button type="button" tone="ghost" className="size-10 p-0" aria-label="Tambah konteks">
                <Plus className="size-4" />
              </Button>
              <Input
                value={prompt}
                onChange={(event) => setPrompt(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") submitPrompt();
                }}
                placeholder="Ask anything"
                className="h-11 border-0 bg-transparent focus-visible:ring-0"
              />
              <Button type="button" className="size-10 p-0" onClick={submitPrompt} aria-label="Kirim prompt">
                <Send className="size-4" />
              </Button>
            </div>
          </div>
        </Card>

        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {[
            ["Clone laporan shift", Sparkles],
            ["Import order hari ini", TrendingUp],
            ["Upload struk vendor", ReceiptText],
            ["Buat promo menu", Percent],
          ].map(([label, Icon]) => (
            <button
              key={label as string}
              type="button"
              onClick={() => setPrompt(label as string)}
              className="inline-flex h-8 items-center gap-2 rounded-full border border-border bg-card px-3 text-xs font-medium text-muted-foreground transition hover:border-primary hover:text-foreground"
            >
              <Icon className="size-3.5" />
              {label as string}
            </button>
          ))}
        </div>
      </section>

      <section className="grid gap-4 pb-6 md:grid-cols-4">
        {[
          ["Omzet hari ini", "Rp 9.066.000", "+18.2%"],
          ["Late payments", "Rp 943.000", "-12.6%"],
          ["Pending orders", "17", "+2.8%"],
          ["Operating costs", "Rp 2.180.000", "-5.7%"],
        ].map(([label, value, delta]) => (
          <Card key={label} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="mt-3 font-commune text-3xl leading-none">{value}</p>
              </div>
              <span className={cn("text-xs font-semibold", delta.startsWith("-") ? "text-red-500" : "text-emerald-500")}>
                {delta}
              </span>
            </div>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 pb-8 xl:grid-cols-[1fr_360px]">
        <RevenueChart compact />
        <Card className="p-5">
          <div className="mb-5 flex items-center gap-2">
            <Sparkles className="size-5 text-primary" />
            <h2 className="font-commune text-3xl">Action queue</h2>
          </div>
          <div className="space-y-3">
            {[
              "Aktifkan bundle Kopi Susu + Truffle Fries.",
              "Tambah 1 kasir saat QR order melewati 16 tiket.",
              "Siapkan stok ramen sebelum 18.30.",
            ].map((item) => (
              <div key={item} className="rounded-xl border border-border bg-background p-3 text-sm">
                {item}
              </div>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
}

export function BusinessInvitePage() {
  return (
    <div className="space-y-6">
      <ModuleHero
        eyebrow="Undang Karyawan"
        title="Kode referral untuk kasir, dapur, dan supervisor."
        description="Staff masuk ke workspace dengan kode yang sama, lalu role access menentukan halaman yang boleh mereka kelola."
        action={<LinkButton href="/employee/join">Buka portal staff</LinkButton>}
      />
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <InviteCard />
        <Card className="p-5">
          <h2 className="font-commune text-3xl">Role access</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {[
              ["Kasir", "POS, pembayaran, pickup"],
              ["Dapur", "KDS, timer, status masak"],
              ["Supervisor", "Pesanan, katalog, laporan shift"],
            ].map(([role, scope]) => (
              <div key={role} className="rounded-xl border border-border bg-background p-4">
                <ShieldCheck className="mb-5 size-5 text-primary" />
                <p className="font-semibold">{role}</p>
                <p className="mt-2 text-sm text-muted-foreground">{scope}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

export function BusinessTablesPage() {
  return (
    <div className="space-y-6">
      <ModuleHero
        eyebrow="QR Meja"
        title="Setiap meja punya URL order sendiri."
        description="Tempel QR di meja, customer scan, order masuk ke queue, lalu kasir dan dapur bergerak dari status yang sama."
        action={<LinkButton href="/customer/table/07">Buka Meja 07</LinkButton>}
      />
      <QrTableGrid />
    </div>
  );
}

export function BusinessSettingsPage() {
  return (
    <div className="space-y-6">
      <ModuleHero
        eyebrow="Workspace Setting"
        title="Profil kedai, jam operasional, role, dan notifikasi."
        description="Atur identitas workspace clickfor.run agar semua touchpoint customer dan staff terasa konsisten."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="font-commune text-3xl">Workspace profile</h2>
          <div className="mt-5 space-y-4">
            <label className="block text-sm font-medium">
              Nama workspace
              <Input className="mt-2" defaultValue="Kedai Nusantara" />
            </label>
            <label className="block text-sm font-medium">
              Domain
              <Input className="mt-2" defaultValue="kedai-nusantara.clickfor.run" />
            </label>
            <label className="block text-sm font-medium">
              Jam operasional
              <Input className="mt-2" defaultValue="10.00 - 22.00 WIB" />
            </label>
          </div>
        </Card>
        <Card className="p-5">
          <h2 className="font-commune text-3xl">Notification preference</h2>
          <div className="mt-5 space-y-3">
            {[
              ["Pesanan baru", "Aktif"],
              ["Pickup siap", "Aktif"],
              ["Stok menipis", "Aktif"],
              ["Laporan harian", "21.30 WIB"],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between rounded-xl bg-muted p-4">
                <span className="flex items-center gap-2">
                  <Bell className="size-4 text-primary" />
                  {label}
                </span>
                <span className="text-sm text-muted-foreground">{value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

export function BusinessPosPage() {
  const [category, setCategory] = useState<MenuCategory | "semua">("semua");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [table, setTable] = useState("07");
  const [payment, setPayment] = useState("qris");
  const [numpad, setNumpad] = useState("0");
  const [orderDone, setOrderDone] = useState(false);

  const visible =
    category === "semua" ? menuItems : menuItems.filter((item) => item.category === category);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;

  function addItem(item: (typeof menuItems)[number]) {
    setCart((prev) => {
      const existing = prev.find((cartItem) => cartItem.id === item.id);
      if (existing) {
        return prev.map((cartItem) =>
          cartItem.id === item.id ? { ...cartItem, qty: cartItem.qty + 1 } : cartItem
        );
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, qty: 1 }];
    });
  }

  function changeQty(id: string, delta: number) {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item))
        .filter((item) => item.qty > 0)
    );
  }

  function pressNum(key: string) {
    setNumpad((prev) => (prev === "0" ? key : prev + key));
  }

  function processOrder() {
    if (cart.length === 0) return;
    setOrderDone(true);
    window.setTimeout(() => {
      setCart([]);
      setNumpad("0");
      setOrderDone(false);
    }, 1500);
  }

  return (
    <div className="grid min-h-[calc(100dvh-65px)] gap-0 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_380px_300px]">
      <section className="border-b border-border lg:border-b-0 lg:border-r">
        <div className="flex gap-1 overflow-x-auto border-b border-border p-4">
          {businessCategories.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCategory(item.id)}
              className={cn(
                "shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium transition",
                category === item.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 xl:grid-cols-4">
          {visible.map((item) => {
            const Icon = item.icon;
            const inCart = cart.find((cartItem) => cartItem.id === item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => addItem(item)}
                className="group rounded-xl border border-border bg-card p-4 text-left transition hover:border-primary hover:bg-primary/5"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary">
                  <Icon className="size-5" />
                </span>
                <p className="mt-4 line-clamp-2 min-h-10 text-sm font-semibold">{item.name}</p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="text-sm text-muted-foreground">{formatRupiah(item.price)}</span>
                  {inCart ? <Badge className="h-6">x{inCart.qty}</Badge> : null}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <aside className="border-b border-border p-4 lg:border-b-0 lg:border-r">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Order meja</p>
            <select
              value={table}
              onChange={(event) => setTable(event.target.value)}
              className="mt-1 rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none"
            >
              {tables.map((item) => (
                <option key={item} value={item}>
                  Meja {item}
                </option>
              ))}
            </select>
          </div>
          <ShoppingCart className="size-5 text-primary" />
        </div>
        <div className="space-y-3">
          {cart.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
              Pilih menu untuk memulai transaksi.
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="rounded-xl border border-border bg-card p-3">
                <div className="flex justify-between gap-3">
                  <p className="text-sm font-semibold">{item.name}</p>
                  <p className="text-sm">{formatRupiah(item.price * item.qty)}</p>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Button type="button" tone="outline" className="size-8 p-0" onClick={() => changeQty(item.id, -1)}>
                      <Minus className="size-3" />
                    </Button>
                    <span className="w-6 text-center text-sm font-semibold">{item.qty}</span>
                    <Button type="button" tone="outline" className="size-8 p-0" onClick={() => changeQty(item.id, 1)}>
                      <Plus className="size-3" />
                    </Button>
                  </div>
                  <Badge className="bg-primary/15 text-primary">Meja {table}</Badge>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span>{formatRupiah(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">PPN 10%</span>
            <span>{formatRupiah(tax)}</span>
          </div>
          <div className="flex justify-between text-base font-bold">
            <span>Total</span>
            <span>{formatRupiah(total)}</span>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {paymentMethods.map((method) => (
            <button
              key={method.id}
              type="button"
              onClick={() => setPayment(method.id)}
              className={cn(
                "rounded-xl border p-3 text-left text-sm transition",
                payment === method.id ? "border-primary bg-primary/10" : "border-border bg-card"
              )}
            >
              {method.label}
            </button>
          ))}
        </div>
        <Button type="button" className="mt-4 w-full" onClick={processOrder}>
          <ReceiptText className="size-4" />
          Proses order
        </Button>
        {orderDone ? (
          <div className="mt-3 rounded-xl border border-primary/30 bg-primary/10 p-3 text-sm text-primary">
            <CheckCircle2 className="mr-2 inline size-4" />
            Order masuk ke queue dapur.
          </div>
        ) : null}
      </aside>

      <aside className="p-4">
        <div className="mb-4 rounded-xl border border-border bg-card p-4">
          <p className="text-sm text-muted-foreground">Input cepat</p>
          <p className="mt-2 font-commune text-4xl">{formatRupiah(Number(numpad) || 0)}</p>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", "000", "0"].map((key) => (
            <Button key={key} type="button" tone="outline" className="h-14 text-lg" onClick={() => pressNum(key)}>
              {key}
            </Button>
          ))}
          <Button type="button" tone="outline" className="h-14" onClick={() => setNumpad((prev) => (prev.length <= 1 ? "0" : prev.slice(0, -1)))}>
            <Delete className="size-4" />
          </Button>
        </div>
        <div className="mt-5 space-y-3">
          {demoOrders.slice(0, 3).map((order) => (
            <div key={order.id} className="rounded-xl border border-border bg-card p-3">
              <div className="flex items-center justify-between">
                <p className="font-semibold">{order.id}</p>
                <StatusPill status={order.status} />
              </div>
              <p className="mt-1 text-sm text-muted-foreground">Meja {order.table} - {order.items}</p>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}

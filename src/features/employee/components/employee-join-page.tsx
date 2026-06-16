"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BadgeCheck,
  BriefcaseBusiness,
  CheckCircle2,
  CircleDollarSign,
  Clock3,
  ClipboardList,
  LogOut,
  QrCode,
  ShieldCheck,
  Sparkles,
  Store,
  Timer,
} from "lucide-react";

import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Click4Logo } from "@/components/shared/logo";
import {
  Badge,
  Button,
  Card,
  CardContent,
  Input,
  StatusPill,
} from "@/components/ui";
import { demoOrders, tables } from "@/components/data";

const VALID_CODE = "CF-WRK-2407";

function getOrderSteps(items: string) {
  const isFood = items.toLowerCase().includes("rice") || items.toLowerCase().includes("ramen") || items.toLowerCase().includes("ayam") || items.toLowerCase().includes("fries") || items.toLowerCase().includes("toast");
  if (isFood) {
    return [
      "Persiapan mangkok & alas saji",
      "Pemasakan & penggorengan utama",
      "Plating topping & siram saus",
      "Quality check & tempel label meja"
    ];
  } else {
    return [
      "Persiapan cup & es batu",
      "Racik espresso / seduh teh",
      "Tuang susu / sirup / base rasa",
      "Quality check & seal cup minuman"
    ];
  }
}

function getCustomizationTags(items: string) {
  const tags: string[] = [];
  const lower = items.toLowerCase();
  if (lower.includes("rice") || lower.includes("ramen") || lower.includes("ayam")) {
    tags.push("Level 4");
    tags.push("Extra telur");
  }
  if (lower.includes("kopi") || lower.includes("matcha") || lower.includes("tea")) {
    tags.push("Less ice");
    tags.push("Less sugar");
  }
  if (lower.includes("fries") || lower.includes("toast")) {
    tags.push("Extra keju");
  }
  return tags;
}

function formatElapsed(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

export default function EmployeeJoinPage() {
  const [workspaceName, setWorkspaceName] = useState("Kedai Nusantara");
  const [referralCode, setReferralCode] = useState("CF-WRK-2407");
  const [joined, setJoined] = useState(false);
  const [error, setError] = useState(false);
  const [orders, setOrders] = useState(demoOrders);
  const [checkedSteps, setCheckedSteps] = useState<Record<string, string[]>>({});
  const [elapsedTimes, setElapsedTimes] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    demoOrders.forEach((o) => {
      initial[o.id] = o.minutes * 60;
    });
    return initial;
  });

  // Increment elapsed time for active orders
  useEffect(() => {
    if (!joined) return;
    const interval = setInterval(() => {
      setElapsedTimes((prev) => {
        const next = { ...prev };
        orders.forEach((o) => {
          if (o.status !== "selesai" && o.status !== "siap") {
            next[o.id] = (next[o.id] || 0) + 1;
          }
        });
        return next;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [joined, orders]);

  function handleJoin(e: React.FormEvent) {
    e.preventDefault();
    if (referralCode.trim().toUpperCase() !== VALID_CODE) {
      setError(true);
      setTimeout(() => setError(false), 1000);
      return;
    }
    setJoined(true);
  }

  function toggleStep(orderId: string, step: string) {
    setCheckedSteps((prev) => {
      const steps = prev[orderId] || [];
      const newSteps = steps.includes(step)
        ? steps.filter((s) => s !== step)
        : [...steps, step];
      return { ...prev, [orderId]: newSteps };
    });
  }

  function advanceOrder(id: string) {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== id) return o;
        const next: typeof o["status"] =
          o.status === "baru"
            ? "diproses"
            : o.status === "diproses"
              ? "siap"
              : "selesai";
        return { ...o, status: next };
      })
    );
  }

  if (joined) {
    return (
      <main className="min-h-dvh bg-zinc-50 dark:bg-[#07070a] text-foreground transition-all duration-300">
        {/* Header */}
        <header className="sticky top-0 z-40 border-b border-border bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md px-4 py-3">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
              Beranda
            </Link>
            <div className="flex flex-col items-center">
              <Click4Logo size="sm" />
              <p className="font-mono text-[10px] text-muted-foreground mt-0.5 uppercase tracking-widest font-semibold">
                Kitchen Display System (KDS)
              </p>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <button
                onClick={() => setJoined(false)}
                className="grid size-9 place-items-center rounded-full border border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground transition-all duration-200"
                aria-label="Logout"
                title="Keluar dari portal staff"
              >
                <LogOut className="size-4 text-destructive" />
              </button>
            </div>
          </div>
        </header>

        <section className="mx-auto max-w-7xl px-4 py-6">
          {/* Personal Staff Greeting Card */}
          <div className="mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 rounded-3xl bg-linear-to-br from-emerald-600/90 to-teal-800/90 dark:from-zinc-950 dark:to-zinc-900 p-6 text-white border border-emerald-500/20 dark:border-white/10 shadow-xl shadow-emerald-900/10">
            <div className="flex items-center gap-4">
              <div className="grid size-14 place-items-center rounded-2xl bg-white/15 dark:bg-primary/20 font-commune text-2xl text-white dark:text-primary backdrop-blur font-bold shadow-inner">
                AP
              </div>
              <div>
                <p className="font-mono text-[10px] text-emerald-200 dark:text-primary uppercase tracking-widest font-semibold">Selamat bekerja</p>
                <h2 className="font-commune text-3xl">Adi Pratama</h2>
                <p className="text-xs text-white/70 dark:text-muted-foreground">Shift Sore - Konsol Dapur Utama - {workspaceName}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <div className="rounded-2xl bg-white/10 dark:bg-white/5 px-4 py-2 border border-white/5 backdrop-blur text-center min-w-20">
                <p className="text-[10px] text-white/60">Terselesaikan</p>
                <p className="font-mono text-lg font-bold">14 / 20</p>
              </div>
              <div className="rounded-2xl bg-white/10 dark:bg-white/5 px-4 py-2 border border-white/5 backdrop-blur text-center min-w-20">
                <p className="text-[10px] text-white/60">Kepuasan</p>
                <p className="font-mono text-lg font-bold text-primary">98%</p>
              </div>
            </div>
          </div>

          {/* Performance Stats Grid */}
          <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: "Kecepatan Persiapan",
                value: "09m 42s",
                subText: "Target < 15 menit",
                icon: Timer,
                color: "text-emerald-500 bg-emerald-500/10",
              },
              {
                label: "Rating Layanan",
                value: "4.9 ★",
                subText: "Dari 42 ulasan meja",
                icon: Award,
                color: "text-amber-500 bg-amber-500/10",
              },
              {
                label: "Tip Hari Ini",
                value: "Rp 120.000",
                subText: "Siap didistribusikan",
                icon: CircleDollarSign,
                color: "text-blue-500 bg-blue-500/10",
              },
              {
                label: "Akurasi Pesanan",
                value: "100%",
                subText: "Zero komplain",
                icon: ShieldCheck,
                color: "text-primary bg-primary/10",
              },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i }}
              >
                <Card className="p-4 border border-border bg-card">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground font-semibold">{stat.label}</span>
                    <span className={`grid size-8 place-items-center rounded-xl ${stat.color}`}>
                      <stat.icon className="size-4" />
                    </span>
                  </div>
                  <p className="mt-2 font-commune text-2xl leading-none text-foreground">{stat.value}</p>
                  <p className="mt-1 text-[10px] text-muted-foreground">{stat.subText}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
            {/* KDS Active Tickets Grid */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
            >
              <Card className="rounded-3xl overflow-hidden bg-white dark:bg-zinc-950/40 dark:border-zinc-900 border border-zinc-200">
                <CardContent className="p-5">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider font-semibold">
                        Kitchen Console (KDS)
                      </p>
                      <h2 className="font-commune text-3xl">Antrean Pesanan</h2>
                    </div>
                    <div className="relative">
                      <ClipboardList className="size-6 text-primary" />
                      <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground animate-pulse-glow">
                        {orders.filter((o) => o.status !== "selesai").length}
                      </span>
                    </div>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <AnimatePresence>
                      {orders.filter(o => o.status !== "selesai").map((order) => {
                        const orderSteps = getOrderSteps(order.items);
                        const currentChecked = checkedSteps[order.id] || [];
                        const progressPercent = Math.round((currentChecked.length / orderSteps.length) * 100);
                        const elapsedSeconds = elapsedTimes[order.id] || 0;
                        const formattedTime = formatElapsed(elapsedSeconds);
                        
                        let timerColor = "text-emerald-700 bg-emerald-500/8 border-emerald-500/20 dark:text-emerald-400 dark:bg-emerald-500/10 dark:border-emerald-500/20";
                        let timerLabel = "Normal";

                        if (order.status === "siap") {
                          timerColor = "text-primary bg-primary/10 border-primary/20";
                          timerLabel = "Saji";
                        } else if (elapsedSeconds >= 600) {
                          timerColor = "text-red-500 bg-red-500/10 border-red-500/30 dark:text-red-400 dark:bg-red-950/20 dark:border-red-500/30 animate-pulse font-bold";
                          timerLabel = "Kritis";
                        } else if (elapsedSeconds >= 300) {
                          timerColor = "text-amber-600 bg-amber-500/10 border-amber-500/20 dark:text-amber-400 dark:bg-amber-500/12 dark:border-amber-500/20 font-semibold";
                          timerLabel = "Sedang";
                        }

                        const customizationTags = getCustomizationTags(order.items);
                        
                        return (
                          <motion.div
                            key={order.id}
                            layout
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex flex-col border border-border rounded-2xl p-4 bg-card dark:bg-zinc-950/80 dark:border-zinc-900 shadow-sm hover:border-primary/30 transition-all gap-4"
                          >
                            {/* Ticket Header */}
                            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-border pb-3">
                              <div>
                                <div className="flex items-center gap-2">
                                  <p className="font-mono text-sm font-bold text-foreground">
                                    {order.id}
                                  </p>
                                  <StatusPill status={order.status} />
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">
                                  Meja {order.table} - Pelanggan: <span className="font-semibold text-foreground">{order.customer}</span>
                                </p>
                              </div>
                              <div className={`flex items-center gap-1.5 text-[10px] px-2.5 py-1 rounded-full border ${timerColor}`}>
                                <span className="size-1.5 rounded-full bg-current animate-pulse" />
                                <span>{formattedTime} ({timerLabel})</span>
                              </div>
                            </div>

                            {/* Menu Items */}
                            <div>
                              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Detail Menu:</p>
                              <p className="text-sm text-foreground mt-1 font-semibold leading-relaxed">{order.items}</p>
                              
                              {/* Customization Badges */}
                              {customizationTags.length > 0 && (
                                <div className="flex flex-wrap gap-1.5 mt-2">
                                  {customizationTags.map((tag) => (
                                    <span key={tag} className="text-[10px] px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-600 border border-amber-500/20 dark:text-amber-400 dark:border-amber-500/30 font-medium">
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>

                            {/* KDS Steps Checklist */}
                            <div className="bg-muted/30 dark:bg-zinc-900/40 rounded-xl p-3 border border-border text-xs space-y-2">
                              <div className="flex justify-between items-center">
                                <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">KDS Checklist</p>
                                <span className="text-[10px] text-muted-foreground font-semibold font-mono">{currentChecked.length}/{orderSteps.length}</span>
                              </div>
                              
                              <div className="space-y-1.5">
                                {orderSteps.map((step) => {
                                  const isChecked = currentChecked.includes(step);
                                  return (
                                    <button
                                      key={step}
                                      onClick={() => toggleStep(order.id, step)}
                                      className={`flex w-full items-center gap-2 rounded-lg border p-1.5 text-left text-xs transition-all duration-200 ${
                                        isChecked
                                          ? "border-emerald-500/30 bg-emerald-500/5 text-emerald-800 dark:text-emerald-300 dark:bg-emerald-500/10"
                                          : "border-border bg-white dark:bg-zinc-950 text-muted-foreground hover:bg-muted/50"
                                      }`}
                                    >
                                      <span className={`grid size-4 shrink-0 place-items-center rounded-md border ${isChecked ? "border-emerald-500 bg-emerald-500" : "border-border"}`}>
                                        {isChecked && <CheckCircle2 className="size-3 text-white" />}
                                      </span>
                                      <span className="truncate">{step}</span>
                                    </button>
                                  );
                                })}
                              </div>

                              <div className="h-1 w-full bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-emerald-500 transition-all duration-300"
                                  style={{ width: `${progressPercent}%` }}
                                />
                              </div>
                            </div>

                            {/* Ticket Footer Action */}
                            <div className="flex items-center justify-between gap-3 border-t border-border pt-3 mt-1">
                              <div>
                                <p className="text-[10px] text-muted-foreground font-semibold">Metode Pembayaran</p>
                                <p className="font-mono text-sm font-semibold text-primary">
                                  {order.payment}
                                </p>
                              </div>
                              <Button
                                className="h-9 gap-1.5 px-4 font-semibold shadow-xs"
                                tone={order.status === "siap" ? "primary" : "default"}
                                onClick={() => advanceOrder(order.id)}
                              >
                                <CheckCircle2 className="size-4" />
                                {order.status === "baru" ? "Mulai Proses" : order.status === "diproses" ? "Siap Saji" : "Selesaikan"}
                              </Button>
                            </div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Side Info Column */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.4 }}
              className="space-y-5"
            >
              {/* Shift info */}
              <Card className="rounded-3xl">
                <CardContent className="p-5">
                  <div className="mb-4 flex items-center gap-3">
                    <Clock3 className="size-5 text-primary" />
                    <h2 className="font-commune text-2xl">Shift Sore</h2>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      {
                        label: "Antrean masuk",
                        value: String(orders.filter(o => o.status === "baru").length),
                        color: "bg-blue-500",
                      },
                      {
                        label: "Sedang dimasak",
                        value: String(orders.filter(o => o.status === "diproses").length),
                        color: "bg-amber-500",
                      },
                      {
                        label: "Siap disajikan",
                        value: String(orders.filter(o => o.status === "siap").length),
                        color: "bg-primary",
                      },
                      {
                        label: "Selesai shift ini",
                        value: String(orders.filter(o => o.status === "selesai").length + 14),
                        color: "bg-zinc-400",
                      },
                    ].map(({ label, value, color }) => (
                      <div
                        key={label}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-2 text-sm">
                          <span
                            className={`size-2 rounded-full ${color}`}
                          />
                          {label}
                        </div>
                        <span className="font-commune text-lg text-foreground font-semibold">{value}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* QR Meja */}
              <Card className="rounded-3xl">
                <CardContent className="p-5">
                  <div className="mb-4 flex items-center gap-3">
                    <QrCode className="size-5 text-primary" />
                    <h2 className="font-commune text-2xl">Akses QR Meja</h2>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {tables.map((table) => (
                      <Link
                        key={table}
                        href={`/customer/table/${table}`}
                        className="flex aspect-square items-center justify-center rounded-xl border border-border text-sm font-semibold transition hover:border-primary hover:bg-primary/5 hover:text-primary bg-card text-foreground"
                      >
                        {table}
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick tip */}
              <Card className="rounded-3xl border-primary/20 bg-primary/5 dark:bg-primary/5 dark:border-primary/10">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <Sparkles className="mt-0.5 size-5 text-primary shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-foreground">KDS Interaktif</p>
                      <p className="mt-1.5 text-xs leading-6 text-muted-foreground">
                        Cek antrean pesanan di atas, selesaikan langkah persiapan di checklist pengerjaan produk, dan klik tombol aksi untuk mengupdate status ke kasir secara real-time.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-background text-foreground p-6 md:p-10">
      {/* Theme toggle absolute position */}
      <div className="absolute right-4 top-4 z-40">
        <ThemeToggle />
      </div>

      {/* Ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,oklch(0.849_0.207_128.8_/_0.12),transparent)]" />
      <div className="absolute inset-0 grid-bg opacity-30 dark:opacity-40" />

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="relative z-10 grid w-full max-w-5xl gap-6 lg:grid-cols-[0.9fr_1.1fr]"
      >
        <div>
          {/* Back link */}
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Kembali ke Beranda
          </Link>

          <div
            className={`overflow-hidden rounded-3xl border transition-all duration-200 ${
              error
                ? "border-destructive/40 animate-[wiggle_0.2s_ease-in-out_2]"
                : "border-border"
            } bg-card text-card-foreground shadow-2xl`}
          >
          {/* Card header */}
          <div className="border-b border-border p-6">
            <div className="flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                <BriefcaseBusiness className="size-5" />
              </div>
              <div>
                <Click4Logo size="sm" />
                <p className="text-xs text-muted-foreground mt-0.5 font-semibold">Staff access</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="p-6">
            <Badge className="mb-5 bg-primary/20 border border-primary/30 text-primary">
              <Store className="size-3.5" />
              Team access
            </Badge>
            <h1 className="font-commune text-4xl">Gabung Workspace</h1>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Masukkan nama workspace dan kode referral dari owner untuk mulai.
            </p>

            <form onSubmit={handleJoin} className="mt-6 space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="workspace-name" className="text-sm font-medium text-foreground/80">
                  Nama workspace
                </label>
                <Input
                  id="workspace-name"
                  value={workspaceName}
                  onChange={(e) => setWorkspaceName(e.target.value)}
                  placeholder="Kedai Nusantara"
                  className="border-input bg-background text-foreground placeholder:text-muted-foreground/45"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="referral-code" className="text-sm font-medium text-foreground/80">
                  Kode referral
                </label>
                <Input
                  id="referral-code"
                  value={referralCode}
                  onChange={(e) => {
                    setReferralCode(e.target.value);
                    setError(false);
                  }}
                  className={`font-mono placeholder:text-muted-foreground/45 ${
                    error ? "border-destructive focus-visible:ring-destructive/20" : ""
                  }`}
                  placeholder="CF-WRK-XXXX"
                />
                <p
                  className={`text-xs transition ${
                    error ? "text-destructive font-medium" : "text-muted-foreground"
                  }`}
                >
                  {error
                    ? "Kode tidak valid. Gunakan kode akses: CF-WRK-2407"
                    : "Gunakan kode akses: CF-WRK-2407"}
                </p>
              </div>

              <Button
                type="submit"
                className="mt-2 w-full h-11 font-semibold"
              >
                Gabung ke dashboard staff
                <ArrowRight className="size-4" />
              </Button>
            </form>

            {/* Features list */}
            <div className="mt-6 space-y-2.5 border-t border-border pt-5">
              {[
                "Akses antrean POS secara real-time",
                "Update status order: Baru - Siap",
                "Lihat QR meja dan status shift",
              ].map((text) => (
                <div key={text} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="size-4 shrink-0 text-primary" />
                  {text}
                </div>
              ))}
            </div>
        </div>
        </div>
        </div>

        <div className="hidden overflow-hidden rounded-3xl border border-border bg-zinc-950 p-6 text-white shadow-2xl shadow-black/20 lg:block">
          <div className="flex items-center justify-between">
            <Badge className="bg-primary/20 text-primary border border-primary/30">
              <BadgeCheck className="size-3.5" />
              Staff console
            </Badge>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-white/60">
              CF-WRK-2407
            </span>
          </div>
          <h2 className="mt-6 font-commune text-4xl leading-none">
            Antrean dapur real-time, siap diproses per tiket.
          </h2>
          <p className="mt-3 text-sm leading-7 text-white/55">
            Karyawan melihat prioritas order, checklist persiapan, timer, payment status,
            dan QR meja dalam satu layar kerja.
          </p>
          <div className="mt-6 grid gap-3">
            {demoOrders.slice(0, 3).map((order, index) => (
              <div
                key={order.id}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs text-primary">{order.id}</p>
                    <p className="mt-1 text-sm font-semibold">Meja {order.table}</p>
                    <p className="mt-1 text-xs leading-5 text-white/45">{order.items}</p>
                  </div>
                  <span className="rounded-full border border-primary/25 bg-primary/15 px-2.5 py-1 text-[10px] font-semibold text-primary">
                    {index === 0 ? "Prioritas" : "Normal"}
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[10px] text-white/55">
                  <span className="rounded-lg bg-white/5 px-2 py-1">Checklist</span>
                  <span className="rounded-lg bg-white/5 px-2 py-1">{order.payment}</span>
                  <span className="rounded-lg bg-white/5 px-2 py-1">{order.minutes}m</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Background decorations */}
      <div className="absolute bottom-0 left-0 size-48 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute right-0 top-0 size-48 rounded-full bg-primary/4 blur-3xl pointer-events-none" />
    </main>
  );
}

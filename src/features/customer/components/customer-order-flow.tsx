"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  BellRing,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Minus,
  PartyPopper,
  Plus,
  QrCode,
  ShoppingBag,
  Trash2,
  X,
  Zap,
} from "lucide-react";

import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Badge, Button, Card, CounterBadge, Modal } from "@/components/ui";
import { Click4Logo } from "@/components/shared/logo";
import {
  confettiColors,
  customerCategories,
  menuItems,
  paymentCategories,
  paymentIconMap,
  statusSteps,
} from "@/components/data";
import { cn, formatRupiah } from "@/lib/utils";
import type { CustomerCartItem, MenuCategory, MenuItem, PersistedCartEntry } from "@/types";


function readSavedCart(tableId: string): CustomerCartItem[] {
  if (typeof window === "undefined") return [];
  const saved = window.localStorage.getItem(`click4-cart-${tableId}`);
  if (!saved) return [];

  try {
    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .map((entry: PersistedCartEntry) => {
        if (!entry) return null;
        const nestedItem =
          entry.item && typeof entry.item === "object" && "id" in entry.item
            ? (entry.item as { id?: unknown }).id
            : entry.item;
        const itemId = typeof entry.itemId === "string" ? entry.itemId : nestedItem;
        if (typeof itemId !== "string") return null;

        const realItem = menuItems.find((menuItem) => menuItem.id === itemId);
        if (!realItem) return null;

        return {
          item: realItem,
          quantity: typeof entry.quantity === "number" ? entry.quantity : 1,
          note: typeof entry.note === "string" ? entry.note : "",
        };
      })
      .filter((entry): entry is CustomerCartItem => entry !== null);
  } catch {
    return [];
  }
}

function ConfettiPiece({ delay, index }: { delay: number; index: number }) {
  const color = confettiColors[index % confettiColors.length];
  const left = (index * 37 + 11) % 100;
  const rotate = 180 + index * 31;
  const duration = 1.5 + (index % 5) * 0.12;
  return (
    <motion.div
      initial={{ y: -20, rotate: 0, opacity: 1 }}
      animate={{ y: "100vh", rotate, opacity: 0 }}
      transition={{ duration, delay, ease: "easeIn" }}
      className="fixed top-0 z-[100] h-3 w-2 rounded-sm"
      style={{ background: color, left: `${left}%` }}
    />
  );
}

export function CustomerOrderDemo({ tableId }: { tableId: string }) {
  const [category, setCategory] = useState<MenuCategory | "semua">("semua");
  const [cart, setCart] = useState<CustomerCartItem[]>([]);
  const [cartLoaded, setCartLoaded] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState("qris");
  const [orderStage, setOrderStage] = useState<"menu" | "payment" | "tracking">("menu");
  const [status, setStatus] = useState(0);
  const [banner, setBanner] = useState("");
  const [showCart, setShowCart] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [expandedPayment, setExpandedPayment] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setCart(readSavedCart(tableId));
      setCartLoaded(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, [tableId]);

  useEffect(() => {
    if (!cartLoaded) return;
    window.localStorage.setItem(`click4-cart-${tableId}`, JSON.stringify(cart));
  }, [cart, cartLoaded, tableId]);

  useEffect(() => {
    if (orderStage !== "tracking") return;
    const t1 = window.setTimeout(() => setStatus(1), 1200);
    const t2 = window.setTimeout(() => {
      setStatus(2);
      setBanner(`Pesanan meja ${tableId} siap diambil!`);
      setShowConfetti(true);
      navigator.vibrate?.([180, 80, 180, 80, 260]);
      setTimeout(() => setShowConfetti(false), 3200);
    }, 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [orderStage, tableId]);

  const visibleMenu = useMemo(
    () => category === "semua" ? menuItems : menuItems.filter((m) => m.category === category),
    [category]
  );

  const subtotal = cart.reduce((s, e) => s + e.item.price * e.quantity, 0);
  const serviceFee = Math.round(subtotal * 0.05);
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + serviceFee + tax;
  const cartCount = cart.reduce((s, e) => s + e.quantity, 0);

  function addToCart(item: MenuItem) {
    setCart((prev) => {
      const ex = prev.find((e) => e.item.id === item.id);
      if (ex) return prev.map((e) => e.item.id === item.id ? { ...e, quantity: e.quantity + 1 } : e);
      return [...prev, { item, quantity: 1, note: "" }];
    });
  }

  function updateQty(id: string, delta: number) {
    setCart((prev) => prev.map((e) => e.item.id === id ? { ...e, quantity: Math.max(0, e.quantity + delta) } : e).filter((e) => e.quantity > 0));
  }

  function updateNote(id: string, note: string) {
    setCart((prev) => prev.map((e) => e.item.id === id ? { ...e, note } : e));
  }

  function handleCheckout() {
    if (orderStage === "menu") { setOrderStage("payment"); setShowCart(true); }
    else if (orderStage === "payment") {
      setOrderStage("tracking");
      setBanner("Pembayaran berhasil. Pesanan masuk ke dapur.");
      setShowCart(false);
    }
  }

  function resetOrder() {
    setCart([]);
    setOrderStage("menu");
    setBanner("");
    setStatus(0);
  }

  const paymentCateg = paymentCategories.find((p) => p.id === selectedPayment);
  const pickupCode = useMemo(() => {
    const tableNumber = Number.parseInt(tableId, 10);
    const seed = Number.isFinite(tableNumber) ? tableNumber : tableId.length * 17;
    return 100 + ((seed * 37) % 900);
  }, [tableId]);

  const cartContent = (
    <div className="flex flex-col">
      {/* Cart header */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="font-mono text-xs text-muted-foreground">
            {orderStage === "payment" ? "Pilih pembayaran" : "Keranjang kamu"}
          </p>
          <h2 className="font-commune text-3xl">Meja {tableId}</h2>
        </div>
        {orderStage === "payment" && (
          <button
            onClick={() => setOrderStage("menu")}
            className="flex items-center gap-1 text-sm font-medium text-primary"
          >
            <ArrowLeft className="size-3.5" />
            Kembali
          </button>
        )}
        <button onClick={() => setShowCart(false)} className="grid size-8 place-items-center rounded-full border border-border transition hover:bg-muted lg:hidden">
          <X className="size-4" />
        </button>
      </div>

      {/* Tracking state */}
      {orderStage === "tracking" && (
        <div>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mb-6 overflow-hidden rounded-2xl bg-primary p-5 text-primary-foreground"
          >
            <Zap className="mb-3 size-8" />
            <p className="font-commune text-2xl">Pesanan berhasil!</p>
            <p className="mt-1 font-mono text-sm opacity-70">Kode: CF-{tableId}-{pickupCode}</p>
          </motion.div>
          <div className="space-y-4">
            {statusSteps.map((step, i) => (
              <motion.div key={step} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 * i }} className="flex items-center gap-3">
                <span className={cn("grid size-9 shrink-0 place-items-center rounded-full border transition-all",
                  i <= status ? "border-primary bg-primary text-primary-foreground" : "border-border bg-muted text-muted-foreground"
                )}>
                  {i < status ? <CheckCircle2 className="size-4" /> : <Clock3 className="size-4" />}
                </span>
                <div>
                  <p className="text-sm font-medium">{step}</p>
                  <p className="text-xs text-muted-foreground">{i === 2 ? "Ambil di meja kasir" : "Otomatis diupdate"}</p>
                </div>
                {i === status && i < 2 && <span className="ml-auto size-2 rounded-full bg-primary animate-pulse" />}
              </motion.div>
            ))}
          </div>
          <Button tone="secondary" className="mt-6 w-full" onClick={resetOrder}>Pesan lagi</Button>
        </div>
      )}

      {/* Cart items */}
      {orderStage === "menu" && (
        <>
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <ShoppingBag className="mb-3 size-10 text-muted-foreground/30" />
              <p className="text-sm text-muted-foreground">Tambahkan menu untuk mulai pesan.</p>
            </div>
          ) : (
            <div className="space-y-3">
              <AnimatePresence>
                {cart.map((entry) => {
                  const Icon = entry.item.icon;
                  const isValidIcon = Icon && (typeof Icon === "function" || (typeof Icon === "object" && Icon !== null && "$$typeof" in Icon));
                  return (
                    <motion.div key={entry.item.id} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                      <div className="rounded-2xl bg-muted p-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <div className="relative size-10 shrink-0 overflow-hidden rounded-xl" style={!entry.item.image ? { background: `linear-gradient(135deg, ${entry.item.gradientFrom}, ${entry.item.gradientTo})` } : undefined}>
                              {entry.item.image ? (
                                <Image src={entry.item.image} alt={entry.item.name} fill sizes="40px" className="object-cover" />
                              ) : isValidIcon ? (
                                <div className="grid size-full place-items-center">
                                  <Icon className="size-5 text-white" />
                                </div>
                              ) : null}
                            </div>
                            <div>
                              <p className="text-sm font-medium leading-snug">{entry.item.name}</p>
                              <p className="font-mono text-sm text-primary">{formatRupiah(entry.item.price * entry.quantity)}</p>
                            </div>
                          </div>
                          <button onClick={() => updateQty(entry.item.id, -entry.quantity)} className="grid size-7 place-items-center rounded-lg text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive">
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>
                        <div className="mt-2.5 flex items-center gap-2">
                          <div className="flex items-center gap-1">
                            <Button tone="secondary" className="size-7 p-0 rounded-lg" onClick={() => updateQty(entry.item.id, -1)}><Minus className="size-3" /></Button>
                            <span className="w-8 text-center font-mono text-sm font-semibold">{entry.quantity}</span>
                            <Button tone="secondary" className="size-7 p-0 rounded-lg" onClick={() => updateQty(entry.item.id, 1)}><Plus className="size-3" /></Button>
                          </div>
                          <input value={entry.note} onChange={(e) => updateNote(entry.item.id, e.target.value)} placeholder="Catatan (opsional)" className="h-7 min-w-0 flex-1 rounded-lg border border-border bg-card px-2 text-xs outline-none focus:ring-2 focus:ring-ring" />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
          {cart.length > 0 && (
            <>
              <div className="mt-4 space-y-1.5 border-t border-border pt-4 text-sm">
                <div className="flex justify-between text-muted-foreground"><span>Subtotal</span><span className="font-mono">{formatRupiah(subtotal)}</span></div>
                <div className="flex justify-between text-muted-foreground"><span>Service 5%</span><span className="font-mono">{formatRupiah(serviceFee)}</span></div>
                <div className="flex justify-between text-muted-foreground"><span>Pajak 10%</span><span className="font-mono">{formatRupiah(tax)}</span></div>
                <div className="flex justify-between border-t border-border pt-2 font-semibold text-base">
                  <span>Total</span><span className="font-mono text-primary">{formatRupiah(total)}</span>
                </div>
              </div>
              <Button className="mt-4 h-11 w-full" onClick={handleCheckout}>
                Lanjut ke pembayaran
                <ChevronRight className="size-4" />
              </Button>
            </>
          )}
        </>
      )}

      {/* Payment step */}
      {orderStage === "payment" && (
        <>
          <div className="space-y-2">
            {paymentCategories.map((cat) => {
              const Icon = paymentIconMap[cat.icon] ?? QrCode;
              const isSelected = selectedPayment === cat.id;
              const isExpanded = expandedPayment === cat.id;
              return (
                <div key={cat.id} className={cn("overflow-hidden rounded-2xl border transition-all", isSelected ? "border-primary bg-primary/5" : "border-border bg-card")}>
                  <button
                    onClick={() => {
                      setSelectedPayment(cat.id);
                      setExpandedPayment(isExpanded ? null : cat.id);
                    }}
                    className="flex w-full items-center gap-3 p-3 text-left"
                  >
                    <div className={cn("grid size-10 shrink-0 place-items-center rounded-xl transition", isSelected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
                      <Icon className="size-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold">{cat.label}</p>
                      <p className="truncate text-xs text-muted-foreground">{cat.description}</p>
                    </div>
                    {isSelected && <CheckCircle2 className="size-4 shrink-0 text-primary" />}
                  </button>
                  <AnimatePresence>
                    {isSelected && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
                        <div className="flex flex-wrap gap-1.5 border-t border-border px-3 pb-3 pt-2">
                          {cat.providers.map((p) => (
                            <span key={p} className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">{p}</span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
          <div className="mt-4 rounded-2xl bg-muted p-3">
            <div className="flex justify-between text-sm font-semibold">
              <span>Total pembayaran</span>
              <span className="font-mono text-primary">{formatRupiah(total)}</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">Bayar via {paymentCateg?.label}</p>
          </div>
          <Button className="mt-4 h-11 w-full" onClick={handleCheckout}>
            Konfirmasi & Bayar
            <Zap className="size-4" />
          </Button>
        </>
      )}
    </div>
  );

  return (
    <main className="min-h-dvh bg-background text-foreground">
      {/* Confetti */}
      <AnimatePresence>
        {showConfetti && Array.from({ length: 28 }).map((_, i) => <ConfettiPiece key={i} index={i} delay={i * 0.04} />)}
      </AnimatePresence>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border glass-nav px-4 py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground">
            <ArrowLeft className="size-4" />
            <span className="hidden sm:inline">Beranda</span>
          </Link>
          <Click4Logo size="sm" />
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button onClick={() => setShowCart(true)} className="relative lg:hidden" aria-label="Keranjang">
              <div className="grid size-9 place-items-center rounded-full border border-border bg-card transition hover:bg-muted">
                <ShoppingBag className="size-4" />
              </div>
              <CounterBadge count={cartCount} />
            </button>
          </div>
        </div>
      </header>

      {/* Banner */}
      <AnimatePresence>
        {banner && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="sticky top-[57px] z-30 border-b border-primary/30 bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground"
          >
            {status === 2 ? <PartyPopper className="mr-2 inline size-4" /> : <BellRing className="mr-2 inline size-4" />}
            {banner}
          </motion.div>
        )}
      </AnimatePresence>

      <section className="mx-auto max-w-7xl px-4 py-6 lg:grid lg:grid-cols-[1fr_420px] lg:gap-8">
        {/* Left: menu */}
        <div>
          {/* Hero strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative mb-6 overflow-hidden rounded-3xl bg-zinc-950 p-6 text-white"
          >
            <div className="absolute -right-8 -top-8 size-32 rounded-full bg-primary/20 blur-2xl" />
            <div className="absolute -bottom-8 left-12 size-24 rounded-full bg-primary/10 blur-xl" />
            <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="size-2 rounded-full bg-primary animate-pulse" />
                  <span className="font-mono text-xs text-white/60">Meja {tableId} · QR aktif</span>
                </div>
                <h1 className="font-commune text-4xl leading-none sm:text-5xl">
                  Pesan dari<br />sini, bayar<br /><span className="text-primary">di sini.</span>
                </h1>
                <p className="mt-4 max-w-sm text-sm leading-6 text-white/55">
                  Pilih menu favorit kamu, pilih cara bayar, dan pesanan langsung masuk ke dapur.
                </p>
              </div>
              <div className="shrink-0">
                <div className="grid size-20 place-items-center rounded-2xl border border-white/10 bg-white/5">
                  <QrCode className="size-10 text-primary" />
                </div>
                <p className="mt-2 text-center font-commune text-3xl text-white">{tableId}</p>
              </div>
            </div>
            {/* Stats row */}
            <div className="relative mt-5 grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
              {[
                { label: "Metode bayar", value: "8+" },
                { label: "Avg waktu", value: "10 mnt" },
                { label: "Pickup alert", value: "Otomatis" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="font-commune text-xl text-white">{value}</p>
                  <p className="text-xs text-white/40">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Category tabs */}
          <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
            {customerCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition",
                  category === cat.id
                    ? "border-primary bg-primary text-primary-foreground shadow-sm shadow-primary/25"
                    : "border-border bg-card text-muted-foreground hover:border-primary/20 hover:bg-primary/5 hover:text-foreground"
                )}
              >
                {cat.emoji} {cat.label}
              </button>
            ))}
          </div>

          {/* Menu grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {visibleMenu.map((item, i) => {
              const Icon = item.icon;
              const isValidIcon = Icon && (typeof Icon === "function" || (typeof Icon === "object" && Icon !== null && "$$typeof" in Icon));
              const inCart = cart.find((e) => e.item.id === item.id);
              return (
                <motion.div key={item.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                  <Card className={cn("card-hover group relative h-full overflow-hidden", inCart && "border-primary/40 shadow-md shadow-primary/8")}>
                    {/* Food photo or gradient fallback */}
                    {item.image ? (
                      <div className="relative h-44 w-full overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="(max-width: 640px) 100vw, 50vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {/* Subtle gradient overlay for readability */}
                        <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent" />
                        {/* Badges on top of image */}
                        <div className="absolute bottom-2 left-3 right-3 flex items-end justify-between">
                          <div className="flex flex-wrap gap-1">
                            {item.popular && <Badge className="text-xs shadow-sm">⭐ Favorit</Badge>}
                          </div>
                          <span className="rounded-full bg-black/50 px-2 py-0.5 font-mono text-xs text-white/90 backdrop-blur-sm">{item.prepTime} mnt</span>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="h-2 w-full" style={{ background: `linear-gradient(90deg, ${item.gradientFrom}, ${item.gradientTo})` }} />
                        <div className="px-5 pt-5 flex items-start justify-between gap-3">
                          <div className="grid size-14 place-items-center rounded-2xl shadow-md" style={{ background: `linear-gradient(135deg, ${item.gradientFrom}, ${item.gradientTo})` }}>
                            {isValidIcon ? <Icon className="size-7 text-white" /> : null}
                          </div>
                          <div className="flex flex-col items-end gap-1">
                            {item.popular && <Badge className="text-xs">⭐ Favorit</Badge>}
                            <span className="font-mono text-xs text-muted-foreground">{item.prepTime} mnt</span>
                          </div>
                        </div>
                      </>
                    )}

                    <div className="p-5 pt-4">
                      <h2 className="font-commune text-xl leading-tight">{item.name}</h2>
                      <p className="mt-1.5 min-h-10 text-sm leading-6 text-muted-foreground">{item.description}</p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span key={tag} className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">{tag}</span>
                        ))}
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <p className="font-mono text-lg font-bold text-primary">{formatRupiah(item.price)}</p>
                        {inCart ? (
                          <div className="flex items-center gap-1">
                            <Button tone="secondary" className="size-8 p-0 rounded-xl" onClick={() => updateQty(item.id, -1)}>
                              <Minus className="size-3.5" />
                            </Button>
                            <span className="w-8 text-center font-mono text-sm font-bold text-primary">{inCart.quantity}</span>
                            <Button className="size-8 p-0 rounded-xl" onClick={() => addToCart(item)}>
                              <Plus className="size-3.5" />
                            </Button>
                          </div>
                        ) : (
                          <Button onClick={() => addToCart(item)} className="h-9 gap-1.5 rounded-xl px-4">
                            <Plus className="size-3.5" />
                            Tambah
                          </Button>
                        )}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Desktop sidebar */}
        <aside className="hidden lg:block lg:sticky lg:top-24 lg:self-start">
          <Card className="rounded-3xl p-5">
            {cartContent}
          </Card>
        </aside>
      </section>

      {/* Mobile floating cart button */}
      <AnimatePresence>
        {cartCount > 0 && !showCart && orderStage === "menu" && (
          <motion.button
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            onClick={() => setShowCart(true)}
            className="fixed bottom-6 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-full border border-primary/30 bg-primary px-5 py-3 shadow-xl shadow-primary/30 lg:hidden"
          >
            <div className="relative">
              <ShoppingBag className="size-5 text-primary-foreground" />
              <CounterBadge count={cartCount} />
            </div>
            <span className="text-sm font-semibold text-primary-foreground">
              {cartCount} item · {formatRupiah(total)}
            </span>
            <ChevronRight className="size-4 text-primary-foreground/70" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Mobile cart modal */}
      <Modal open={showCart} onClose={() => setShowCart(false)} className="max-h-[90dvh] overflow-y-auto">
        {cartContent}
      </Modal>
    </main>
  );
}

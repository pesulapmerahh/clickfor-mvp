"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView, useScroll, useTransform } from "motion/react";
import {
  ArrowRight,
  BarChart3,
  Bell,
  Bot,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  Menu,
  QrCode,
  Sparkles,
  Star,
  Store,
  TrendingUp,
  UsersRound,
  X,
  Zap,
} from "lucide-react";

import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Badge, Card, CardContent, LinkButton } from "@/components/ui";
import { Click4Logo } from "@/components/shared/logo";
import { landingAccessList, landingFeaturesList, testimonials } from "@/components/data";
import { cn } from "@/lib/utils";

/* ── Animated Counter ── */
function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const step = (timestamp: number, startTime: number) => {
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame((t) => step(t, startTime));
    };
    requestAnimationFrame((t) => step(t, t));
  }, [inView, target]);
  return <span ref={ref}>{count.toLocaleString("id-ID")}{suffix}</span>;
}

/* ── Section Reveal ── */
function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Floating Stat Card ── */
function FloatCard({ title, value, trend, tone, className, delay }: {
  title: string; value: string; trend: string; tone: "dark" | "light" | "lime"; className: string; delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6, ease: "easeOut" }}
      className={cn(
        "absolute hidden rounded-2xl border p-4 shadow-2xl backdrop-blur md:block",
        tone === "dark" && "border-white/10 bg-zinc-950/90 text-white",
        tone === "light" && "border-zinc-200/80 bg-white/90 text-zinc-950 shadow-zinc-950/10",
        tone === "lime" && "border-primary/60 bg-primary text-primary-foreground shadow-primary/20",
        className
      )}
    >
      <p className="text-xs opacity-60">{title}</p>
      <p className="mt-1 font-commune text-2xl leading-none">{value}</p>
      <p className="mt-1 font-mono text-xs opacity-70">{trend}</p>
    </motion.div>
  );
}

/* ── Hero Visual ── */
function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -40]);
  return (
    <motion.div ref={ref} style={{ y }} className="relative">
      <div className="relative min-h-[560px] overflow-hidden rounded-[2rem] border border-zinc-200/60 bg-zinc-50 shadow-2xl shadow-zinc-950/8 dark:border-white/8 dark:bg-zinc-900/80 dark:shadow-black/40 lg:min-h-[640px]">
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,oklch(0.849_0.207_128.8_/_0.22),transparent_38%),radial-gradient(circle_at_5%_95%,oklch(1_0_0_/_0.55),transparent_28%)] dark:bg-[radial-gradient(circle_at_50%_15%,oklch(0.849_0.207_128.8_/_0.18),transparent_40%)]" />
        {/* Topbar */}
        <div className="absolute left-4 right-4 top-4 z-10 flex items-center justify-between rounded-full border border-white/60 bg-white/70 px-4 py-2.5 shadow-sm backdrop-blur dark:border-white/8 dark:bg-zinc-950/55">
          <Click4Logo size="sm" />
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-primary animate-pulse" />
            <span className="font-mono text-xs text-muted-foreground">Workspace aktif</span>
          </span>
        </div>
        <FloatCard title="Order aktif" value="17" trend="+2.8%" tone="dark" className="left-[6%] top-[28%] -rotate-[12deg] w-36" delay={0.2} />
        <FloatCard title="Meja QR" value="Meja 07" trend="QR ready" tone="lime" className="left-[25%] top-[17%] -rotate-[5deg] w-36" delay={0.3} />
        <FloatCard title="Omzet" value="8,7jt" trend="+18%" tone="light" className="right-[8%] top-[14%] rotate-[9deg] w-36" delay={0.4} />
        <FloatCard title="Avg prep" value="09m" trend="-11%" tone="dark" className="right-[2%] top-[44%] rotate-[5deg] w-36" delay={0.5} />
        <FloatCard title="Revenue" value="Rp 54rb" trend="QRIS" tone="lime" className="right-[20%] bottom-[10%] rotate-[8deg] w-40" delay={0.35} />
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
          className="absolute left-1/2 top-1/2 hidden w-[18rem] -translate-x-1/2 -translate-y-1/2 rounded-[1.75rem] border border-white/60 bg-white/88 p-4 shadow-2xl backdrop-blur dark:border-white/8 dark:bg-zinc-950/85 md:block"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-xs text-muted-foreground">Kedai Nusantara</p>
              <h3 className="mt-0.5 font-commune text-2xl">Dashboard</h3>
            </div>
            <Badge><Sparkles />Live</Badge>
          </div>
          <div className="mt-4 space-y-2">
            {[
              { label: "Order aktif", value: "17", trend: "+2.8%" },
              { label: "Omzet hari ini", value: "Rp 8,7jt", trend: "+18%" },
              { label: "Avg prep", value: "09m", trend: "-11%" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between rounded-xl bg-zinc-100/80 p-2.5 dark:bg-white/8">
                <div>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="font-mono text-sm font-semibold">{item.value}</p>
                </div>
                <span className="font-mono text-xs text-primary">{item.trend}</span>
              </div>
            ))}
          </div>
        </motion.div>
        <div className="absolute inset-x-4 bottom-4 z-10 grid gap-2 grid-cols-3 md:hidden">
          {[{ label: "QR Meja", icon: QrCode }, { label: "POS Staff", icon: Store }, { label: "AI Insight", icon: Bot }].map(({ label, icon: Icon }) => (
            <div key={label} className="rounded-2xl border border-zinc-200 bg-white/90 p-3 shadow-sm backdrop-blur dark:border-white/10 dark:bg-zinc-950/80">
              <Icon className="mb-2 size-6 stroke-[1.6] text-primary" />
              <p className="font-commune text-lg leading-none">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ── How it works step ── */
function StepCard({ number, title, description, delay }: { number: string; title: string; description: string; delay: number }) {
  return (
    <Reveal delay={delay}>
      <div className="relative flex gap-4">
        <div className="shrink-0">
          <div className="flex size-12 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 font-commune text-xl text-primary">{number}</div>
        </div>
        <div className="pt-1.5">
          <h3 className="font-commune text-2xl leading-none">{title}</h3>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">{description}</p>
        </div>
      </div>
    </Reveal>
  );
}

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <main className="min-h-dvh overflow-hidden bg-background text-foreground">
      {/* ── NAVBAR ── */}
      <nav
        className={cn(
          "fixed inset-x-0 top-0 z-50 px-4 py-3 transition-all duration-300 sm:px-6",
          scrolled || mobileOpen ? "glass-nav shadow-sm shadow-black/5" : "bg-transparent"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <Click4Logo href="/" size="md" />

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 md:flex">
            {/* Fitur Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("fitur")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className={cn(
                  "flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground",
                  activeDropdown === "fitur" && "bg-muted text-foreground"
                )}
              >
                Fitur <ChevronDown className={cn("size-3.5 transition-transform duration-200", activeDropdown === "fitur" && "rotate-180")} />
              </button>
              <AnimatePresence>
                {activeDropdown === "fitur" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 top-full mt-2 w-[340px] rounded-2xl border border-border bg-card p-4 shadow-xl"
                  >
                    <div className="grid gap-2">
                      {landingFeaturesList.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          className="flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-muted"
                        >
                          <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl", item.color)}>
                            <item.icon className="size-5" />
                          </span>
                          <div>
                            <p className="text-sm font-semibold">{item.title}</p>
                            <p className="text-xs text-muted-foreground mt-0.5 leading-normal">{item.description}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a
              href="#cara-kerja"
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
            >
              Cara Kerja
            </a>
            
            <a
              href="#harga"
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
            >
              Harga
            </a>

            {/* Akses Cepat Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("akses")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className={cn(
                  "flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground",
                  activeDropdown === "akses" && "bg-muted text-foreground"
                )}
              >
                Akses Cepat <ChevronDown className={cn("size-3.5 transition-transform duration-200", activeDropdown === "akses" && "rotate-180")} />
              </button>
              <AnimatePresence>
                {activeDropdown === "akses" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 top-full mt-2 w-[300px] rounded-2xl border border-border bg-card p-3 shadow-xl"
                  >
                    <div className="grid gap-1">
                      {landingAccessList.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          className="flex items-start gap-3 rounded-xl p-2 transition hover:bg-muted"
                        >
                          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                            <item.icon className="size-4" />
                          </span>
                          <div>
                            <p className="text-sm font-semibold">{item.title}</p>
                            <p className="text-xs text-muted-foreground mt-0.5 leading-normal">{item.description}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/login"
              className="hidden rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition hover:text-foreground sm:block"
            >
              Masuk
            </Link>
            <LinkButton href="/login" className="hidden sm:inline-flex h-9 gap-1.5 px-4 text-sm">
              Mulai sekarang
              <ArrowRight className="size-3.5" />
            </LinkButton>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="grid size-9 place-items-center rounded-lg border border-border bg-card transition hover:bg-muted md:hidden"
              aria-label="Menu navigasi"
            >
              {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="border-t border-border bg-background/95 backdrop-blur-lg md:hidden overflow-hidden"
            >
              <div className="flex flex-col gap-4 px-4 py-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60 mb-2 px-2">Fitur Utama</p>
                  <div className="grid gap-1.5">
                    {landingFeaturesList.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-muted transition"
                      >
                        <span className={cn("grid size-8 shrink-0 place-items-center rounded-lg", item.color)}>
                          <item.icon className="size-4" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold">{item.title}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="h-px bg-border/50" />

                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60 mb-2 px-2">Akses Cepat</p>
                  <div className="grid gap-1.5">
                    {landingAccessList.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-muted transition"
                      >
                        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                          <item.icon className="size-4" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold">{item.title}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="h-px bg-border/50" />

                <div className="flex flex-col gap-2.5">
                  <a
                    href="#cara-kerja"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-2 text-sm font-semibold text-muted-foreground hover:bg-muted hover:text-foreground transition"
                  >
                    Cara Kerja
                  </a>
                  <a
                    href="#harga"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-2 text-sm font-semibold text-muted-foreground hover:bg-muted hover:text-foreground transition"
                  >
                    Harga
                  </a>
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-2 text-sm font-semibold text-muted-foreground hover:bg-muted hover:text-foreground transition"
                  >
                    Masuk
                  </Link>
                  <LinkButton
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="h-11 w-full gap-2 rounded-xl text-base"
                  >
                    Mulai sekarang
                    <ArrowRight className="size-4" />
                  </LinkButton>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ── HERO ── */}
      <section className="relative px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pb-24 lg:pt-36">
        <div className="absolute inset-x-0 top-0 -z-10 h-[820px] bg-[radial-gradient(ellipse_60%_50%_at_20%_20%,oklch(0.849_0.207_128.8_/_0.18),transparent),radial-gradient(ellipse_40%_40%_at_85%_5%,oklch(0.4_0.12_140_/_0.1),transparent)]" />
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <Badge className="mb-5 h-6 gap-1.5 px-3 text-xs">
                <Sparkles />
                QR menu · POS · AI insight · Tim karyawan
              </Badge>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-commune text-5xl leading-[0.95] sm:text-6xl lg:text-[5rem]"
            >
              Satu platform untuk seluruh operasional kedai kamu.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-6 max-w-lg text-base leading-8 text-muted-foreground sm:text-lg"
            >
              Customer scan QR, pesan dari meja, bayar otomatis. Owner pantau omzet dan insight AI. Karyawan fokus ke order.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <LinkButton href="/login" className="h-11 px-6">
                Coba gratis sekarang
                <ArrowRight />
              </LinkButton>
              <LinkButton href="/business" tone="outline" className="h-11 px-6">
                Lihat dashboard owner
              </LinkButton>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-8 grid max-w-lg grid-cols-3 gap-3"
            >
              {[
                { label: "UMKM aktif", value: 2400, suffix: "+" },
                { label: "Order diproses", value: 180, suffix: "rb+" },
                { label: "Kepuasan", value: 98, suffix: "%" },
              ].map((stat) => (
                <Card key={stat.label} className="rounded-2xl bg-white/70 p-4 backdrop-blur dark:bg-white/5">
                  <p className="font-commune text-2xl text-foreground">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
                </Card>
              ))}
            </motion.div>
          </div>
          <HeroVisual />
        </div>
        <div className="mt-12 flex justify-center">
          <motion.a href="#fitur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
            className="flex flex-col items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground">
            <span>Scroll untuk lihat fitur</span>
            <ChevronDown className="size-4 animate-bounce" />
          </motion.a>
        </div>
      </section>

      {/* ── SOCIAL PROOF ── */}
      <section className="border-y border-border bg-muted/40 px-4 py-6 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-12 gap-y-4">
          <p className="w-full text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground/60">Dipercaya oleh UMKM terbaik Indonesia</p>
          {["🏪 Kedai Kopi Rindang", "🍜 Warung Nusantara Rasa", "🍽️ Bistro Senja Bandung", "☕ Kopitiam Merdeka", "🍱 Dapur Ibu Sari"].map((name) => (
            <span key={name} className="text-sm font-medium text-muted-foreground/60">{name}</span>
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="fitur" className="px-4 py-20 sm:px-6 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-14 text-center">
              <Badge className="mb-4"><Zap />Semua yang kamu butuhkan</Badge>
              <h2 className="font-commune text-4xl sm:text-5xl lg:text-6xl">Fitur lengkap, satu platform.</h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-muted-foreground">
                Dari QR meja sampai laporan AI, semuanya terintegrasi dan bisa dipakai hari ini juga.
              </p>
            </div>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: QrCode, title: "QR Menu per Meja", description: "Setiap meja punya URL unik. Customer scan, pilih menu, bayar, tanpa antre dan tanpa buku menu.", tone: "lime", delay: 0 },
              { icon: Store, title: "POS Real-time", description: "Order masuk langsung ke layar POS dapur dan kasir. Status otomatis terupdate, nol delay.", tone: "dark", delay: 0.08 },
              { icon: Bot, title: "AI Insight", description: "Rekomendasi menu, prediksi demand, dan strategi omzet dari AI yang sudah tahu pola kedai kamu.", tone: "glass", delay: 0.16 },
              { icon: CreditCard, title: "Pembayaran Fleksibel", description: "QRIS, e-wallet, VA, kartu kredit, retail outlet, direct debit, atau PayLater dalam satu flow.", tone: "glass", delay: 0.04 },
              { icon: Bell, title: "Notifikasi Pickup", description: "Customer dapat getaran di HP saat pesanan siap. Tidak perlu panggil nama atau pakai pager fisik.", tone: "lime", delay: 0.12 },
              { icon: UsersRound, title: "Manajemen Tim", description: "Undang karyawan dengan referral code. Hak akses terbatas sesuai peran: kasir, dapur, atau owner.", tone: "dark", delay: 0.2 },
            ].map(({ icon: Icon, title, description, tone, delay }) => (
              <Reveal key={title} delay={delay}>
                <Card className={cn("card-hover h-full overflow-hidden",
                  tone === "lime" && "border-primary/30 bg-primary/8 dark:bg-primary/10",
                  tone === "dark" && "border-zinc-800/50 bg-zinc-950 text-white dark:bg-zinc-950/80"
                )}>
                  <CardContent className="p-6">
                    <span className={cn("mb-5 grid size-12 place-items-center rounded-2xl",
                      tone === "lime" && "bg-primary text-primary-foreground",
                      tone === "dark" && "bg-white/10 text-white",
                      tone === "glass" && "bg-primary/10 text-primary"
                    )}>
                      <Icon className="size-6" />
                    </span>
                    <h3 className="font-commune text-2xl leading-none">{title}</h3>
                    <p className={cn("mt-3 text-sm leading-7", tone === "dark" ? "text-white/60" : "text-muted-foreground")}>
                      {description}
                    </p>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="cara-kerja" className="bg-muted/30 px-4 py-20 sm:px-6 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-14 text-center">
              <Badge className="mb-4"><BarChart3 />Cara kerja</Badge>
              <h2 className="font-commune text-4xl sm:text-5xl lg:text-6xl">Setup dalam 3 langkah.</h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-8 text-muted-foreground">
                Tidak perlu teknis. Tidak perlu hardware mahal. Mulai hari ini dari HP kamu.
              </p>
            </div>
          </Reveal>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
            <div className="space-y-10">
              <StepCard number="01" title="Buat workspace & tambah meja" description="Daftar, beri nama kedai, lalu generate QR code untuk tiap meja dalam hitungan detik. Tidak perlu printer khusus." delay={0} />
              <StepCard number="02" title="Customer scan & pesan langsung" description="Tempel QR di meja. Customer scan, lihat menu, tambah ke keranjang, dan bayar dari HP mereka sendiri." delay={0.1} />
              <StepCard number="03" title="Owner pantau & analisa dari mana saja" description="Dashboard real-time menampilkan order, omzet, dan insight AI. Kamu bisa pantau kedai dari rumah sekalipun." delay={0.2} />
            </div>
            <Reveal delay={0.15}>
              <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-xl dark:shadow-black/30">
                <div className="absolute -right-8 -top-8 size-32 rounded-full bg-primary/10 blur-2xl" />
                <div className="absolute -bottom-8 -left-8 size-32 rounded-full bg-primary/8 blur-2xl" />
                <div className="relative">
                  <Badge className="mb-4"><Sparkles />Live dashboard</Badge>
                  <h3 className="font-commune text-3xl">Kedai Nusantara</h3>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">Sabtu, 14 Jun · 19.42 WIB</p>
                  <div className="mt-6 space-y-3">
                    {[
                      { label: "Order masuk", value: "17", icon: QrCode, color: "text-blue-500" },
                      { label: "Sedang diproses", value: "5", icon: Store, color: "text-amber-500" },
                      { label: "Siap diambil", value: "3", icon: Bell, color: "text-primary" },
                    ].map(({ label, value, icon: Icon, color }) => (
                      <div key={label} className="flex items-center justify-between rounded-2xl bg-muted/60 p-3">
                        <div className="flex items-center gap-3">
                          <span className="grid size-9 place-items-center rounded-xl bg-background">
                            <Icon className={cn("size-4", color)} />
                          </span>
                          <p className="text-sm font-medium">{label}</p>
                        </div>
                        <p className="font-commune text-2xl">{value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 rounded-2xl bg-primary/10 p-4 border border-primary/20">
                    <p className="font-mono text-xs text-primary">AI insight</p>
                    <p className="mt-1 text-sm leading-6">Kopi Susu Aren demand naik 22% sebelum jam 19. Stok sekarang!</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── ROLES ── */}
      <section className="px-4 py-20 sm:px-6 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-14 text-center">
              <Badge className="mb-4"><UsersRound />Tiga perspektif</Badge>
              <h2 className="font-commune text-4xl sm:text-5xl lg:text-6xl">Untuk semua yang terlibat.</h2>
            </div>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              { title: "Customer", meta: "Table ordering", description: "Scan QR, pilih menu, bayar digital, dan dapat notifikasi saat pesanan siap.", path: "/customer/table/07", features: ["QR scan", "Menu digital", "QRIS payment", "Pickup alert"], delay: 0 },
              { title: "Owner", meta: "Business dashboard", description: "Pantau omzet, analisa performa menu, kelola karyawan, dan baca insight AI.", path: "/business", features: ["Live KPI", "AI insight", "Manajemen menu", "QR generator"], delay: 0.1 },
              { title: "Karyawan", meta: "Staff POS", description: "Join workspace pakai referral code, lalu fokus ke antrean POS dan update status pesanan.", path: "/employee/join", features: ["Referral join", "Order queue", "Status update", "Shift info"], delay: 0.2 },
            ].map(({ title, meta, description, path, features, delay }) => (
              <Reveal key={title} delay={delay}>
                <Card className="card-hover group flex h-full flex-col overflow-hidden">
                  <CardContent className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{meta}</p>
                    <h3 className="mt-2 font-commune text-4xl">{title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>
                    <ul className="mt-4 space-y-2">
                      {features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="size-4 text-primary shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link href={path} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition group-hover:gap-2.5">
                      Masuk sebagai {title}
                      <ArrowRight className="size-4" />
                    </Link>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="bg-muted/30 px-4 py-20 sm:px-6 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-14 text-center">
              <Badge className="mb-4"><Star />Kata mereka</Badge>
              <h2 className="font-commune text-4xl sm:text-5xl lg:text-6xl">Dipercaya ribuan UMKM.</h2>
            </div>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1}>
                <Card className="card-hover h-full p-6">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} className="size-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-sm leading-7 text-muted-foreground">&ldquo;{t.quote}&rdquo;</p>
                  <div className="mt-5 flex items-center gap-3">
                    <div className="grid size-10 place-items-center rounded-full bg-primary font-commune text-xl text-primary-foreground">{t.avatar}</div>
                    <div>
                      <p className="text-sm font-semibold">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role} · {t.business}</p>
                    </div>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="harga" className="px-4 py-20 sm:px-6 lg:py-28">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <div className="mb-14 text-center">
              <Badge className="mb-4"><CreditCard />Harga</Badge>
              <h2 className="font-commune text-4xl sm:text-5xl lg:text-6xl">Bayar sesuai penggunaan.</h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-8 text-muted-foreground">
                Tidak ada biaya langganan bulanan yang membebankan. Kamu hanya membayar saat platform bekerja untuk kamu.
              </p>
            </div>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2">
            {[
              {
                name: "Starter",
                tagline: "Gratis untuk mulai",
                description: "Cocok untuk kedai yang baru mau go digital.",
                features: ["1 workspace", "Hingga 3 meja QR", "POS dasar", "Laporan harian", "Support via email"],
                cta: "Mulai gratis",
                highlighted: false,
              },
              {
                name: "Pay as you grow",
                tagline: "Per transaksi, bukan per bulan",
                description: "Kamu hanya dikenakan biaya kecil per transaksi yang berhasil. Tidak ada biaya jika tidak ada order.",
                features: ["Unlimited meja QR", "POS + kasir lengkap", "AI insight & analitik", "Invite unlimited karyawan", "Semua metode pembayaran", "Priority support 24/7"],
                cta: "Hubungi kami",
                highlighted: true,
              },
            ].map((tier, i) => (
              <Reveal key={tier.name} delay={i * 0.12}>
                <Card className={cn("card-hover h-full overflow-hidden",
                  tier.highlighted && "border-primary/40 bg-zinc-950 text-white shadow-2xl shadow-primary/10 dark:bg-zinc-950/90"
                )}>
                  <CardContent className="flex flex-col p-7">
                    {tier.highlighted && (
                      <Badge className="mb-4 w-fit bg-primary/20 text-primary border border-primary/30">Paling populer</Badge>
                    )}
                    <h3 className={cn("font-commune text-2xl", tier.highlighted && "text-white")}>{tier.name}</h3>
                    <p className={cn("mt-2 text-sm font-semibold", tier.highlighted ? "text-primary" : "text-primary")}>{tier.tagline}</p>
                    <p className={cn("mt-2 text-sm", tier.highlighted ? "text-white/60" : "text-muted-foreground")}>{tier.description}</p>
                    <ul className="mt-6 space-y-3">
                      {tier.features.map((f) => (
                        <li key={f} className="flex items-center gap-2.5 text-sm">
                          <CheckCircle2 className="size-4 shrink-0 text-primary" />
                          <span className={tier.highlighted ? "text-white/80" : ""}>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <LinkButton href="/login" tone={tier.highlighted ? "primary" : "outline"} className="mt-8 h-11 w-full">
                      {tier.cta}
                    </LinkButton>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <div className="mt-8 rounded-2xl border border-border bg-muted/40 p-5 text-center">
              <TrendingUp className="mx-auto mb-2 size-5 text-primary" />
              <p className="text-sm font-medium">Transparansi penuh</p>
              <p className="mt-1 text-sm text-muted-foreground">Lihat breakdown biaya per transaksi secara real-time di dashboard. Tidak ada biaya tersembunyi.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="px-4 pb-20 sm:px-6">
        <Reveal>
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-zinc-950 p-10 text-white shadow-2xl sm:p-14 dark:border dark:border-white/8">
            <div className="pointer-events-none absolute -left-20 -top-20 size-64 rounded-full bg-primary/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -right-20 size-64 rounded-full bg-primary/10 blur-3xl" />
            <div className="relative text-center">
              <Badge className="mb-5 bg-primary/20 text-primary border border-primary/30">
                <Sparkles />
                Mulai sekarang, gratis
              </Badge>
              <h2 className="font-commune text-4xl sm:text-5xl lg:text-6xl">
                Digitalisasi kedai kamu mulai hari ini.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-8 text-white/55">
                Daftar gratis, setup dalam 5 menit, dan mulai terima order digital dari meja pertama kamu.
              </p>
              <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                <LinkButton href="/login" className="h-12 px-8 text-base">
                  Daftar gratis
                  <ArrowRight />
                </LinkButton>
                <LinkButton href="/business" tone="ghost" className="h-12 px-8 text-base text-white/80 hover:text-white hover:bg-white/10">
                  Lihat dashboard owner
                </LinkButton>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── FOOTER ── */}
      <footer className="relative border-t border-border bg-linear-to-b from-transparent to-muted/20 px-4 py-16 sm:px-6">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_90%,oklch(0.849_0.207_128.8_/_0.06),transparent_45%)]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-10 sm:grid-cols-[1.5fr_1fr_1fr_1fr]">
            {/* Brand */}
            <div className="flex flex-col items-start">
              <Click4Logo href="/" size="md" />
              <p className="mt-4 max-w-xs text-sm leading-7 text-muted-foreground">
                Platform operasional kedai digital. Membantu UMKM mengelola QR menu, POS real-time, dan AI insight dari satu platform terintegrasi.
              </p>
              <div className="mt-6 flex gap-2.5">
                {[
                  { name: "Instagram", icon: "IG" },
                  { name: "Twitter/X", icon: "X" },
                  { name: "LinkedIn", icon: "IN" },
                ].map((s) => (
                  <a
                    key={s.name}
                    href="#"
                    className="grid size-9 place-items-center rounded-xl border border-border bg-card text-xs font-semibold text-muted-foreground shadow-xs transition-all duration-300 hover:scale-105 hover:border-primary hover:bg-primary/10 hover:text-primary"
                    aria-label={s.name}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            {[
              {
                title: "Produk",
                links: [
                  { label: "QR Menu", href: "/customer/table/07" },
                  { label: "Dashboard Owner", href: "/business" },
                  { label: "POS Kasir", href: "/business/pos" },
                  { label: "Manajemen Tim", href: "/employee/join" },
                ],
              },
              {
                title: "Platform",
                links: [
                  { label: "Cara Kerja", href: "#cara-kerja" },
                  { label: "Fitur", href: "#fitur" },
                  { label: "Harga", href: "#harga" },
                  { label: "Status", href: "#" },
                ],
              },
              {
                title: "Perusahaan",
                links: [
                  { label: "Tentang Kami", href: "#" },
                  { label: "Blog", href: "#" },
                  { label: "Karir", href: "#" },
                  { label: "Hubungi Kami", href: "#" },
                ],
              },
            ].map((col) => (
              <div key={col.title}>
                <p className="mb-4 text-sm font-semibold tracking-wide uppercase text-foreground/80">{col.title}</p>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="inline-block text-sm text-muted-foreground transition-all duration-200 hover:translate-x-1 hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
            <p className="text-xs text-muted-foreground">
              © 2026 clickfor.run · All rights reserved.
            </p>
            <div className="flex gap-6 text-xs text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">Kebijakan Privasi</a>
              <a href="#" className="hover:text-primary transition-colors">Syarat & Ketentuan</a>
              <a href="#" className="hover:text-primary transition-colors">Cookie</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}


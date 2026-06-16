"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Sparkles,
  X,
} from "lucide-react";

import { Badge, Button } from "@/components/ui";
import { Click4Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { welcomeRoles, welcomeSlides } from "@/components/data";


export default function WelcomePage() {
  const [current, setCurrent] = useState(0);
  const [showRoleOverlay, setShowRoleOverlay] = useState(false);
  const [prevIndex, setPrevIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const isLastSlide = current === welcomeSlides.length - 1;
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [autoProgress, setAutoProgress] = useState(0);

  const goNext = useCallback(() => {
    if (isLastSlide) {
      setShowRoleOverlay(true);
      return;
    }
    setPrevIndex(current);
    setCurrent((prev) => Math.min(prev + 1, welcomeSlides.length - 1));
    setAutoProgress(0);
  }, [isLastSlide, current]);

  const goPrev = useCallback(() => {
    setPrevIndex(current);
    setCurrent((prev) => Math.max(prev - 1, 0));
    setAutoProgress(0);
  }, [current]);

  const goTo = useCallback((index: number) => {
    setPrevIndex(current);
    setCurrent(index);
    setAutoProgress(0);
  }, [current]);

  useEffect(() => {
    if (showRoleOverlay) return;
    progressRef.current = setInterval(() => {
      setAutoProgress((p) => {
        if (p >= 100) { goNext(); return 0; }
        return p + 1;
      });
    }, 60);
    return () => { if (progressRef.current) clearInterval(progressRef.current); };
  }, [goNext, showRoleOverlay, current]);

  function handleTouchStart(event: React.TouchEvent) {
    touchStartX.current = event.touches[0].clientX;
  }

  function handleTouchEnd(event: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 60) {
      if (delta < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  }

  const slide = welcomeSlides[current];

  return (
    <main className="relative min-h-dvh overflow-hidden" style={{ background: "transparent" }}>
      {/* Animated background */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 bg-linear-to-br from-[var(--slide-bg-from)] via-[var(--slide-bg-via)] to-[var(--slide-bg-to)]"
          style={{
            "--slide-bg-from-light": slide.bgLightFrom,
            "--slide-bg-via-light": slide.bgLightVia,
            "--slide-bg-to-light": slide.bgLightTo,
            "--slide-bg-from-dark": slide.bgDarkFrom,
            "--slide-bg-via-dark": slide.bgDarkVia,
            "--slide-bg-to-dark": slide.bgDarkTo,
          } as React.CSSProperties}
        />
      </AnimatePresence>

      {/* Noise texture overlay */}
      <div className="absolute inset-0 opacity-[0.025] dark:opacity-[0.04] bg-[url('data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjU2IDI1NiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJub2lzZSI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuOSIgbnVtT2N0YXZlcz0iNCIgc3RpdGNoVGlsZXM9InN0aXRjaCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNub2lzZSkiLz48L3N2Zz4=')]" />

      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.045)_1px,transparent_1px)] bg-[size:48px_48px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)]" />

      {/* Header */}
      <header className="fixed left-0 right-0 top-0 z-40 flex items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/">
          <Click4Logo size="sm" />
        </Link>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            onClick={() => setShowRoleOverlay(true)}
            className="flex h-9 items-center gap-2 rounded-full border border-zinc-900/15 bg-white/70 px-4 text-sm text-zinc-700 shadow-sm backdrop-blur transition hover:bg-white hover:text-zinc-950 dark:border-white/20 dark:bg-white/10 dark:text-white/80 dark:hover:bg-white/15 dark:hover:text-white"
          >
            Lewati <ArrowRight className="size-3.5" />
          </button>
        </div>
      </header>

      {/* Slides */}
      <div
        className="relative min-h-dvh"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence mode="wait">
          <motion.section
            key={current}
            initial={{ opacity: 0, x: current > prevIndex ? 40 : -40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: current > prevIndex ? -40 : 40 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="absolute inset-0 flex items-center px-5 pb-32 pt-24 sm:px-8 lg:px-12"
          >
            <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
              {/* Content */}
              <div className="max-w-2xl">
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                  <Badge className="mb-5 h-7 gap-1.5 px-3 text-sm">
                    <slide.icon className="size-3.5" />
                    {slide.badge}
                  </Badge>
                </motion.div>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="font-commune text-4xl font-thin leading-[1.05] sm:text-5xl lg:text-6xl text-zinc-900 dark:text-white"
                >
                  {slide.title}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.22 }}
                  className="mt-5 max-w-xl text-base leading-8 sm:text-lg text-zinc-600 dark:text-white/55"
                >
                  {slide.description}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-8 grid max-w-xl grid-cols-3 gap-3"
                >
                  {slide.features.map((item) => (
                    <div
                      key={item.name}
                      className={`min-h-24 rounded-2xl border p-4 backdrop-blur transition-all duration-300 ${item.lightColor} ${item.darkColor}`}
                    >
                      <p className="font-mono text-[11px] font-bold leading-tight text-current">{item.name}</p>
                      <p className="mt-2 font-commune text-xl leading-none text-current">{item.label}</p>
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.18 }}
                className="relative"
              >
                <div className="relative mx-auto max-w-[560px]">
                  <div className="absolute -inset-4 rounded-[2.5rem] blur-xl opacity-25 dark:opacity-30" style={{ background: slide.accent }} />
                  <div className="relative overflow-hidden rounded-[2rem] border border-zinc-200/60 shadow-2xl shadow-zinc-900/10 dark:border-white/10 dark:shadow-black/40">
                    <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent z-10" />
                    <Image
                      src={slide.imageSrc}
                      alt={slide.title}
                      width={560}
                      height={420}
                      className="w-full object-cover"
                      priority={current === 0}
                    />
                    {/* Metric overlay */}
                    <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between rounded-2xl border border-white/80 bg-white/80 px-4 py-3 shadow-sm backdrop-blur-xl dark:border-white/15 dark:bg-black/50">
                      <div>
                        <p className="text-xs text-zinc-500 dark:text-white/55">{slide.metric.label}</p>
                        <p className="font-commune text-2xl text-zinc-900 dark:text-white">{slide.metric.value}</p>
                      </div>
                      <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 dark:border-primary/40 dark:bg-primary/20 px-3 py-1 font-mono text-xs text-emerald-800 dark:text-primary font-semibold">
                        {slide.metric.trend}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.section>
        </AnimatePresence>

        {/* Progress bars */}
        <div className="absolute bottom-20 left-1/2 z-40 flex -translate-x-1/2 gap-1.5">
          {welcomeSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              className="group relative h-1 w-16 overflow-hidden rounded-full bg-zinc-900/15 dark:bg-white/20"
            >
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full bg-primary"
                style={{
                  width: index < current ? "100%" : index === current ? `${autoProgress}%` : "0%",
                }}
              />
            </button>
          ))}
        </div>

        {/* Nav buttons */}
        <div className="absolute bottom-7 right-5 z-40 flex gap-2">
          {current > 0 && (
            <Button
              onClick={goPrev}
              tone="ghost"
              className="rounded-full border border-zinc-900/15 bg-white/70 text-zinc-700 backdrop-blur hover:bg-white dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
            >
              Kembali
            </Button>
          )}
          <Button
            onClick={goNext}
            className="group h-10 rounded-full px-6 shadow-lg shadow-primary/30"
          >
            {isLastSlide ? "Pilih akses" : "Lanjut"}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Button>
        </div>
      </div>

      {/* Role Overlay */}
      <AnimatePresence>
        {showRoleOverlay && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowRoleOverlay(false)}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, y: 32, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 32, scale: 0.97 }}
              transition={{ duration: 0.28 }}
              className="fixed inset-x-4 top-1/2 z-50 mx-auto max-w-3xl -translate-y-1/2"
            >
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950 p-6 text-white shadow-2xl sm:p-8">
                <div className="absolute -right-16 -top-16 size-48 rounded-full bg-primary/10 blur-3xl" />
                <div className="absolute -bottom-16 -left-16 size-48 rounded-full bg-primary/8 blur-3xl" />
                <button
                  onClick={() => setShowRoleOverlay(false)}
                  className="absolute right-4 top-4 grid size-8 place-items-center rounded-full border border-white/10 bg-white/5 text-white/60 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="size-4" />
                </button>
                <div className="relative">
                  <Badge className="mb-4 bg-primary/20 border border-primary/30 text-primary">
                    <Sparkles className="size-3.5" />
                    Pilih akses
                  </Badge>
                  <h2 className="font-commune text-3xl sm:text-4xl">Kamu mau masuk sebagai siapa?</h2>
                  <p className="mt-2 max-w-lg text-sm leading-6 opacity-50">
                    Setiap role memiliki tampilan dan akses yang berbeda sesuai kebutuhan.
                  </p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {welcomeRoles.map((role, index) => {
                      const Icon = role.icon;
                      return (
                        <motion.div
                          key={role.title}
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1 + index * 0.08 }}
                        >
                          <Link
                            href={role.path}
                            className="group flex flex-col rounded-2xl border border-white/10 bg-white/5 p-5 text-left transition hover:border-primary/40 hover:bg-primary/10 hover:-translate-y-0.5"
                          >
                            <div className="grid size-12 place-items-center rounded-2xl bg-primary/15 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                              <Icon className="size-6" />
                            </div>
                            <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-white/40">{role.meta}</p>
                            <h3 className="mt-1 font-froople text-2xl">{role.title}</h3>
                            <p className="mt-2 text-sm text-white/55">{role.description}</p>
                            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                              Masuk
                              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                            </span>
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}


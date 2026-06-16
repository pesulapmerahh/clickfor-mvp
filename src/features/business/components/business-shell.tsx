"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  BarChart3,
  ChevronDown,
  CircleDollarSign,
  Home,
  LogOut,
  Menu,
  QrCode,
  Settings,
  Store,
  UserPlus,
} from "lucide-react";

import { ThemeToggle } from "@/components/shared/theme-toggle";
import { ownerNav } from "@/components/data";
import { Button, LinkButton } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { OwnerNavItem } from "@/types";

function isActive(pathname: string, href: string) {
  if (href === "/business") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function SidebarLink({
  item,
  pathname,
  onNavigate,
}: {
  item: OwnerNavItem;
  pathname: string;
  onNavigate?: () => void;
}) {
  const Icon = item.icon;
  const active = isActive(pathname, item.href);
  const productOpen = item.href === "/business/products" && pathname.startsWith("/business/products");

  return (
    <div>
      <Link
        href={item.href}
        onClick={onNavigate}
        className={cn(
          "flex h-9 items-center gap-3 rounded-lg px-3 text-sm font-medium transition",
          active
            ? "bg-primary/15 text-primary"
            : "text-muted-foreground hover:bg-muted hover:text-foreground"
        )}
      >
        <Icon className="size-4 shrink-0" />
        <span className="min-w-0 flex-1 truncate">{item.label}</span>
        {item.children ? (
          <ChevronDown
            className={cn("size-3.5 transition-transform", productOpen && "rotate-180")}
          />
        ) : null}
      </Link>

      {item.children && productOpen ? (
        <div className="mt-1 space-y-1 pl-10">
          {item.children.map((child) => (
            <Link
              key={child.href}
              href={child.href}
              onClick={onNavigate}
              className={cn(
                "block rounded-md px-2 py-1.5 text-sm transition",
                pathname === child.href
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {child.label}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function OwnerSidebar({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  const router = useRouter();

  function logout() {
    try {
      localStorage.removeItem("clickfor-session");
      localStorage.removeItem("clickfor-owner-panel");
      localStorage.removeItem("clickfor-staff-session");
    } catch {
      // Ignore storage availability issues in private browsing.
    }
    router.push("/login");
  }

  return (
    <aside className="flex h-full flex-col border-r border-border bg-card/70 px-4 py-6 backdrop-blur-xl dark:bg-black/70">
      <div className="flex items-center gap-3 px-1">
        <span className="grid size-11 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/25">
          <Store className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold">Kedai Nusantara</p>
          <p className="text-xs text-muted-foreground">Enterprise</p>
        </div>
        <ChevronDown className="size-4 text-muted-foreground" />
      </div>

      <nav className="mt-9 flex-1 space-y-1">
        <p className="mb-3 px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Ruang Kerja
        </p>
        {ownerNav.map((item) => (
          <SidebarLink
            key={item.href}
            item={item}
            pathname={pathname}
            onNavigate={onNavigate}
          />
        ))}
      </nav>

      <div className="mt-6 space-y-3">
        <LinkButton
          href="/employee/join"
          tone="outline"
          className="h-10 w-full justify-start"
          onClick={onNavigate}
        >
          <UserPlus className="size-4" />
          Portal Staff
        </LinkButton>
        <div className="rounded-xl border border-border bg-background p-3">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-full bg-zinc-950 font-commune text-white dark:bg-white dark:text-zinc-950">
              N
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">Naya Owner</p>
              <p className="truncate text-xs text-muted-foreground">owner@clickfor.run</p>
            </div>
            <button
              type="button"
              onClick={logout}
              aria-label="Keluar"
              className="rounded-md p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground"
            >
              <LogOut className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}

export function BusinessShell({
  children,
  contentClassName,
}: {
  children: React.ReactNode;
  contentClassName?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  function logout() {
    try {
      localStorage.removeItem("clickfor-session");
      localStorage.removeItem("clickfor-owner-panel");
      localStorage.removeItem("clickfor-staff-session");
    } catch {
      // Ignore storage availability issues in private browsing.
    }
    router.push("/login");
  }

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <div className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block">
        <OwnerSidebar pathname={pathname} />
      </div>

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Tutup menu"
            className="absolute inset-0 bg-black/45"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-[min(88vw,20rem)]">
            <OwnerSidebar pathname={pathname} onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      ) : null}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 border-b border-border bg-background/85 px-4 py-3 backdrop-blur-xl sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Button
                type="button"
                tone="outline"
                className="size-9 p-0 lg:hidden"
                onClick={() => setMobileOpen(true)}
                aria-label="Buka menu"
              >
                <Menu className="size-4" />
              </Button>
              <div className="hidden rounded-xl border border-border bg-card p-1 md:flex">
                <Link
                  href="/business"
                  className={cn(
                    "inline-flex h-9 items-center gap-2 rounded-lg px-3 text-sm font-medium transition",
                    pathname === "/business"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <Home className="size-4" />
                  Page
                </Link>
                <Link
                  href="/business/analytics"
                  className={cn(
                    "inline-flex h-9 items-center gap-2 rounded-lg px-3 text-sm font-medium transition",
                    pathname === "/business/analytics"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <BarChart3 className="size-4" />
                  Analisis
                </Link>
                <Link
                  href="/business/ai"
                  className={cn(
                    "inline-flex h-9 items-center gap-2 rounded-lg px-3 text-sm font-medium transition",
                    pathname === "/business/ai"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <Settings className="size-4" />
                  AI
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <LinkButton href="/business/pos" className="hidden h-10 sm:inline-flex">
                <CircleDollarSign className="size-4" />
                POS Kasir
              </LinkButton>
              <LinkButton
                href="/business/tables"
                tone="secondary"
                className="hidden h-10 sm:inline-flex"
              >
                <QrCode className="size-4" />
                QR Meja
              </LinkButton>
              <ThemeToggle />
              <Button type="button" tone="outline" className="hidden h-10 sm:inline-flex" onClick={logout}>
                <LogOut className="size-4" />
                Keluar
              </Button>
            </div>
          </div>
        </header>

        <main className={cn("min-h-[calc(100dvh-65px)] p-4 sm:p-6 lg:p-8", contentClassName)}>
          {children}
        </main>
      </div>
    </div>
  );
}

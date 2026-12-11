"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Info,
  LayoutDashboard,
  Menu,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

const navItems = [
  { href: "/course", label: "Course", icon: BookOpen },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/setup", label: "Setup", icon: Terminal },
  { href: "/prompts", label: "AI prompts", icon: Sparkles },
  { href: "/about", label: "About", icon: Info },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/course") {
      return pathname === "/course" || pathname.startsWith("/lessons");
    }
    return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300 supports-[backdrop-filter]:bg-background/70",
        scrolled
          ? "border-border bg-background/85"
          : "border-transparent bg-background/70",
      )}
    >
      <span
        className="language-line absolute inset-x-0 top-0 h-[2px]"
        aria-hidden="true"
      />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[14.5px] font-medium transition-colors",
                  active
                    ? "bg-[var(--brand-soft)] text-[var(--brand-strong)]"
                    : "text-muted-foreground hover:bg-[var(--brand-soft)]/60 hover:text-foreground",
                )}
              >
                <Icon
                  className={cn(
                    "size-3.5 shrink-0",
                    active ? "text-[var(--brand)]" : "opacity-70",
                  )}
                />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <Link
            href="/lessons/why-go-and-rust"
            className={buttonVariants({ size: "sm", className: "hidden sm:inline-flex" })}
          >
            Start learning
            <ArrowRight className="size-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="press grid size-10 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-navigation"
          className="border-t border-border bg-background/95 px-4 py-3 shadow-xl backdrop-blur-xl lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="grid gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-3 py-3 text-[16px] font-medium transition-colors",
                    active
                      ? "bg-[var(--brand-soft)] text-[var(--brand-strong)]"
                      : "text-muted-foreground hover:bg-[var(--brand-soft)]/60 hover:text-foreground",
                  )}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Icon
                      className={cn(
                        "size-4 shrink-0",
                        active ? "text-[var(--brand)]" : "opacity-70",
                      )}
                    />
                    {item.label}
                  </span>
                  <ArrowRight className="size-4 opacity-50" />
                </Link>
              );
            })}
          </nav>
          <div className="mt-3 grid gap-2">
            <Link
              href="/lessons/why-go-and-rust"
              onClick={() => setOpen(false)}
              className={buttonVariants({ className: "w-full" })}
            >
              Start learning
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}

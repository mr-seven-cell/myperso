"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { navigation } from "@/data/navigation";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const isActive = useCallback(
    (href: string) => {
      if (href === "/") return pathname === "/";
      return pathname.startsWith(href);
    },
    [pathname]
  );

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-border/60 bg-background/80 shadow-sm backdrop-blur-xl"
            : "bg-transparent"
        )}
      >
        <nav className="container-tight flex h-16 items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-1.5 font-display text-lg font-bold tracking-tight transition-opacity hover:opacity-80"
          >
            myperso
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
          </Link>

          <div className="hidden items-center gap-0.5 md:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-3 py-2 text-sm font-medium transition-colors duration-150 rounded-lg",
                  isActive(item.href)
                    ? "text-foreground"
                    : "text-muted hover:text-foreground hover:bg-surface/60"
                )}
              >
                {item.label}
                {isActive(item.href) && (
                  <span className="absolute bottom-0.5 left-3 right-3 h-0.5 rounded-full bg-accent" />
                )}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button href="/contact" variant="primary" size="sm" className="hidden md:inline-flex">
              Let&apos;s Talk
            </Button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition-all duration-200 hover:border-border-hover hover:text-foreground hover:shadow-sm md:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 md:hidden",
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        )}
      >
        <div
          className={cn(
            "absolute inset-0 bg-background/80 backdrop-blur-sm transition-opacity duration-300",
            mobileOpen ? "opacity-100" : "opacity-0"
          )}
          onClick={closeMobile}
        />
        <div
          className={cn(
            "absolute top-16 left-0 right-0 border-b border-border bg-background p-4 shadow-lg transition-all duration-300 ease-out",
            mobileOpen
              ? "translate-y-0 opacity-100"
              : "-translate-y-2 opacity-0"
          )}
        >
          <div className="flex flex-col gap-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobile}
                className={cn(
                  "rounded-lg px-4 py-3 text-sm font-medium transition-colors",
                  isActive(item.href)
                    ? "bg-accent/10 text-foreground"
                    : "text-muted hover:bg-surface hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
            <Button href="/contact" variant="primary" size="md" className="mt-2 w-full">
              Let&apos;s Talk
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}

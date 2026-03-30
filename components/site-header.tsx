"use client";

import Link from "next/link";
import { Menu, Shield, X } from "lucide-react";
import { useState } from "react";

import { ThemeToggle } from "@/components/theme-toggle";
import { siteConfig } from "@/utils/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[color:var(--background)]/82 backdrop-blur-xl">
      <div className="container-shell flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--accent),var(--accent-2))] text-white shadow-[0_12px_30px_rgba(96,165,250,0.35)]">
            <Shield className="h-5 w-5" />
          </span>
          <div>
            <p className="font-display text-lg font-semibold tracking-tight text-[color:var(--foreground)]">
              DataTrace
            </p>
            <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">
              Privacy Intelligence
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {siteConfig.navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-[color:var(--muted)] transition hover:text-[color:var(--foreground)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Link href="/scan" className="button-primary">
            Scan My Data
          </Link>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[color:var(--foreground)]"
            aria-label="Toggle navigation"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-white/10 lg:hidden">
          <div className="container-shell flex flex-col gap-4 py-5">
            {siteConfig.navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm text-[color:var(--muted)] transition hover:text-[color:var(--foreground)]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/scan"
              onClick={() => setOpen(false)}
              className="button-primary inline-flex justify-center"
            >
              Scan My Data
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}

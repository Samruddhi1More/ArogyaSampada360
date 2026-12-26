"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks, site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/Icons";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image src="/logo.svg" alt="" width={48} height={48} className="h-12 w-12" />
          <span className="leading-tight">
            <span className="block font-display text-lg text-forest">{site.shortName}</span>
            <span className="block text-xs font-semibold tracking-[0.2em] text-wellness">360°</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition ${
                  active ? "text-forest underline decoration-2 underline-offset-8" : "text-ink hover:text-forest"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button href="/get-involved">
            Join Community <ArrowIcon />
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Toggle menu</span>
          <span className="flex flex-col gap-1.5">
            <span className="block h-0.5 w-5 bg-forest" />
            <span className="block h-0.5 w-5 bg-forest" />
            <span className="block h-0.5 w-5 bg-forest" />
          </span>
        </button>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-line bg-white px-5 py-4 lg:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl px-2 py-2 text-sm font-medium text-ink hover:bg-fresh/30"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/get-involved"
              className="rounded-xl px-2 py-2 text-sm font-medium text-ink hover:bg-fresh/30"
              onClick={() => setOpen(false)}
            >
              Get Involved
            </Link>
            <Button href="/get-involved" className="mt-2">
              Join Community <ArrowIcon />
            </Button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

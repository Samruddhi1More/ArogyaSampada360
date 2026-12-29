"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/content/site";
import { BrandMark } from "@/components/ui/BrandMark";
import { Button } from "@/components/ui/Button";
import { ArrowIcon, LeafIcon } from "@/components/ui/Icons";

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

const headerLinks = navLinks.filter((link) => link.href !== "/get-involved");

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b transition-colors ${
          solid ? "border-line bg-cream shadow-[0_8px_24px_rgba(15,93,47,0.06)]" : "border-line/70 bg-cream/80 backdrop-blur"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 sm:px-8 xl:gap-4">
          <Link href="/" className="flex items-center" onClick={() => setOpen(false)} aria-label={site.name}>
            <BrandMark />
          </Link>

          <nav className="hidden items-center gap-3 lg:flex xl:gap-5" aria-label="Primary">
            {headerLinks.map((link) => {
              const active = isActivePath(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`inline-flex items-center gap-1 text-sm font-medium transition-colors ${
                    active ? "text-forest underline decoration-2 underline-offset-8" : "text-ink hover:text-forest"
                  }`}
                >
                  {active ? (
                    <span className="inline-flex h-3.5 w-3.5 [&>svg]:h-3.5 [&>svg]:w-3.5">
                      <LeafIcon />
                    </span>
                  ) : null}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden shrink-0 lg:block">
            <Button href="/get-involved" className="whitespace-nowrap lg:max-xl:px-3.5!">
              Join Community <ArrowIcon />
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-white lg:hidden"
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
      </header>

      {open ? (
        <div id="mobile-nav" className="fixed inset-x-0 top-[4.5rem] bottom-0 z-40 overflow-y-auto bg-cream px-5 py-6 lg:hidden">
          <nav className="flex min-h-full flex-col gap-2" aria-label="Mobile">
            {headerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-2xl px-3 py-3 font-display text-2xl text-forest hover:bg-fresh/30"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button href="/get-involved" className="mt-4">
              Join Community <ArrowIcon />
            </Button>
            <div className="mt-auto space-y-2 pt-8 text-sm text-muted">
              <p>
                Phone:{" "}
                <a href={`tel:${site.phones[0]}`} className="font-semibold text-forest">
                  {site.phones[0]}
                </a>
              </p>
              <p>
                Instagram:{" "}
                <a href={site.instagramUrl} className="font-semibold text-forest" target="_blank" rel="noreferrer">
                  {site.instagramHandle}
                </a>
              </p>
            </div>
          </nav>
        </div>
      ) : null}
    </>
  );
}

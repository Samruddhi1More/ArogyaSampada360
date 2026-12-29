import Link from "next/link";
import { footerLinks, site } from "@/content/site";
import { BrandMark } from "@/components/ui/BrandMark";
import { Container } from "@/components/ui/Container";
import { LeafIcon } from "@/components/ui/Icons";

const exploreLinks = footerLinks.filter(
  (link) => link.href !== "/privacy" && link.href !== "/terms",
);
const visitPhones = site.phones.filter((phone) => phone !== "8806307070");
const visitEmails = site.emails.filter((email) => email !== "sanjay@aarogyasampada360.com");

export function Footer() {
  return (
    <footer className="wave-footer relative mt-auto overflow-hidden text-white">
      <div className="pointer-events-none absolute -right-6 top-8 text-white/10">
        <span className="block scale-[4]">
          <LeafIcon />
        </span>
      </div>
      <Container className="relative grid gap-10 py-14 md:grid-cols-3">
        <div>
          <BrandMark light />
          <p className="mt-3 text-sm text-fresh">{site.marathiName}</p>
          <p className="mt-3 text-sm italic text-fresh">{site.motto}</p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/80">{site.description}</p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-fresh">Visit</p>
          <ul className="mt-3 space-y-1 text-sm">
            {visitPhones.map((phone) => (
              <li key={phone}>
                <a href={`tel:${phone}`} className="underline">
                  {phone}
                </a>
              </li>
            ))}
          </ul>
          <ul className="mt-3 space-y-1 text-sm">
            {visitEmails.map((email) => (
              <li key={email}>
                <a href={`mailto:${email}`} className="underline">
                  {email}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm">
            Instagram:{" "}
            <a href={site.instagramUrl} className="underline" target="_blank" rel="noreferrer">
              {site.instagramHandle}
            </a>
          </p>
          <p className="mt-2 text-sm">
            YouTube:{" "}
            <a href={site.youtubeUrl} className="underline" target="_blank" rel="noreferrer">
              {site.youtubeName}
            </a>
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-fresh">Explore</p>
          <ul className="mt-3 space-y-2 text-sm">
            {exploreLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-fresh">Trust credentials</p>
          <p className="mt-3 text-sm text-white/80">Trust Reg. No. {site.registration}</p>
          <p className="mt-1 text-sm text-white/80">NGO Darpan {site.ngoDarpan}</p>
          <p className="mt-1 text-sm text-white/80">12A registered charitable trust</p>
        </div>
      </Container>
      <Container className="relative border-t border-white/15 py-6 text-xs leading-6 text-white/75">
        <p>{site.disclaimer}</p>
        <p className="mt-3">Photographs are from the Aarogya Sampada 360° Impact Report 2025-26.</p>
        <p className="mt-3 flex flex-wrap gap-4">
          <Link href="/privacy" className="hover:underline">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:underline">
            Terms of Use
          </Link>
        </p>
      </Container>
    </footer>
  );
}

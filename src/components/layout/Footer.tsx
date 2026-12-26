import Link from "next/link";
import { footerLinks, site } from "@/content/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="wave-footer mt-auto text-white">
      <Container className="grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl">{site.name}</p>
          <p className="mt-3 text-sm italic text-fresh">{site.motto}</p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/80">{site.description}</p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-fresh">Visit</p>
          <p className="mt-3 text-sm">{site.location}</p>
          <p className="mt-2 text-sm">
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
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <Container className="border-t border-white/15 py-6 text-xs leading-6 text-white/75">
        <p>{site.disclaimer}</p>
        <p className="mt-3">
          Temporary photography is provided by Unsplash and credited on the relevant pages.
        </p>
      </Container>
    </footer>
  );
}

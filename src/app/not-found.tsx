import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you requested is not available on the Aarogya Sampada 360° website.",
};

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <Image src="/logo.svg" alt="" width={72} height={72} className="mx-auto h-16 w-16" />
      <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-wellness">404</p>
      <h1 className="mt-4 font-display text-4xl text-forest">This path is not on the circle</h1>
      <p className="mx-auto mt-4 max-w-xl text-muted">
        {site.motto} Return home, or continue to About, Events, Programs, or Contact.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/">Go home</Button>
        <Button href="/about" variant="secondary">
          About
        </Button>
        <Button href="/events" variant="secondary">
          Events
        </Button>
        <Button href="/programs" variant="secondary">
          View programs
        </Button>
        <Button href="/contact" variant="secondary">
          Contact
        </Button>
      </div>
    </Container>
  );
}

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-wellness">404</p>
      <h1 className="mt-4 font-display text-4xl text-forest">Page not found</h1>
      <p className="mx-auto mt-4 max-w-xl text-muted">
        The page you requested is not available. Return home or explore programs and events.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Button href="/">Go home</Button>
        <Button href="/programs" variant="secondary">
          View programs
        </Button>
      </div>
    </Container>
  );
}

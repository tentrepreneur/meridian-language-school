import Link from "next/link";
import { Container } from "@/components/container";

export default function NotFound() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="rounded-3xl border border-border bg-surface p-10 text-center sm:p-14">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">404</p>
          <h1 className="mt-3 text-4xl text-brand sm:text-5xl">Page not found</h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-foreground/90 sm:text-lg">
            The page you requested does not exist or may have moved.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex rounded-full border border-brand px-6 py-3 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
          >
            Return Home
          </Link>
        </div>
      </Container>
    </section>
  );
}

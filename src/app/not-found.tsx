import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";

export default function NotFound() {
  return (
    <SiteShell>
      <section className="flex min-h-[60vh] items-center justify-center bg-[var(--color-background-main)] px-4 py-16">
        <div className="max-w-xl text-center">
          <p className="mb-3 font-poppins text-sm font-semibold uppercase tracking-wider text-[var(--color-primary)]">
            404 · Page not found
          </p>
          <h1 className="mb-4 font-poppins text-3xl font-bold text-[var(--color-text-dark)] sm:text-4xl">
            This page isn’t here
          </h1>
          <p className="mb-8 text-[var(--color-text-dark)]/70">
            The link may be outdated, or the page may have moved.
          </p>
          <Link
            href="/"
            className="inline-flex rounded-full bg-[var(--color-primary)] px-6 py-3 font-semibold text-[var(--color-background-main)] transition-opacity hover:opacity-90"
          >
            Back to home
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}

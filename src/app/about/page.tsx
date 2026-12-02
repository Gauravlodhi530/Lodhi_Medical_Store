import Link from "next/link";
import { InfoPage } from "@/components/InfoPage";
import { SiteShell } from "@/components/SiteShell";
import { createPageMetadata } from "@/data/seo";

export const metadata = createPageMetadata({
  title: "About Lodhi Medical Store in Faridabad",
  description:
    "Learn about Lodhi Medical Store, a neighborhood pharmacy near Chacha Chowk in Sector 52, Faridabad.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <SiteShell>
      <InfoPage
        eyebrow="About Lodhi Medical Store"
        title="Everyday healthcare, closer to home"
        description="A simple place to explore healthcare essentials and get in touch with the store."
      >
        <section className="rounded-3xl border border-[var(--color-background-alt)] bg-[var(--color-background-alt)] p-6 sm:p-8">
          <h2 className="mb-3 font-poppins text-xl font-bold text-[var(--color-text-dark)]">
            How we can help
          </h2>
          <p className="leading-relaxed text-[var(--color-text-dark)]/75">
            Browse the listed medicine and healthcare categories, ask the store
            about current product availability, or contact the team about the
            basic health checks shown on this site. Product availability,
            services, and timings should be confirmed directly with the store.
          </p>
        </section>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/categories"
            className="rounded-full bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-[var(--color-background-main)] transition-opacity hover:opacity-90"
          >
            Explore categories
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-secondary)]"
          >
            Contact the store
          </Link>
        </div>
      </InfoPage>
    </SiteShell>
  );
}

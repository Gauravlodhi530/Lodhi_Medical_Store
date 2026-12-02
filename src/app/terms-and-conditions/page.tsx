import { InfoPage } from "@/components/InfoPage";
import { SiteShell } from "@/components/SiteShell";
import { createPageMetadata } from "@/data/seo";

export const metadata = createPageMetadata({
  title: "Terms and Conditions",
  description:
    "Read the draft terms for using the Lodhi Medical Store website.",
  path: "/terms-and-conditions",
});

const sectionClass =
  "rounded-3xl border border-[var(--color-background-alt)] bg-[var(--color-background-alt)] p-6 sm:p-8";

export default function TermsAndConditionsPage() {
  return (
    <SiteShell>
      <InfoPage
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Terms for using this informational website."
      >
        <p className="rounded-2xl border border-[var(--color-secondary)] bg-[var(--color-background-main)] p-4 text-sm leading-relaxed text-[var(--color-text-dark)]">
          Draft for store-owner and legal review. Confirm the business terms
          before publishing.
        </p>
        <section className={sectionClass}>
          <h2 className="mb-3 font-poppins text-xl font-bold text-[var(--color-text-dark)]">
            Website information
          </h2>
          <p className="leading-relaxed text-[var(--color-text-dark)]/75">
            Product listings, service descriptions, prices, offers, and
            timings shown on this site may change. Confirm availability and
            current details directly with the store. A WhatsApp, phone, or
            email enquiry is not an online checkout or confirmed order.
          </p>
        </section>
        <section className={sectionClass}>
          <h2 className="mb-3 font-poppins text-xl font-bold text-[var(--color-text-dark)]">
            Health information
          </h2>
          <p className="leading-relaxed text-[var(--color-text-dark)]/75">
            Website content is general information, not medical diagnosis or
            treatment advice. For personal health concerns, contact a
            qualified healthcare professional. In an emergency, contact local
            emergency services.
          </p>
        </section>
        <section className={sectionClass}>
          <h2 className="mb-3 font-poppins text-xl font-bold text-[var(--color-text-dark)]">
            Review
          </h2>
          <p className="leading-relaxed text-[var(--color-text-dark)]/75">
            The store should add its approved service, ordering, and
            jurisdiction-specific terms and have this page reviewed before
            publication.
          </p>
        </section>
      </InfoPage>
    </SiteShell>
  );
}

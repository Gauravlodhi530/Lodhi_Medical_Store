import Link from "next/link";
import { InfoPage } from "@/components/InfoPage";
import { SiteShell } from "@/components/SiteShell";
import { createPageMetadata } from "@/data/seo";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description: "Read the privacy information for the Lodhi Medical Store website.",
  path: "/privacy-policy",
});

const sectionClass =
  "rounded-3xl border border-[var(--color-background-alt)] bg-[var(--color-background-alt)] p-6 sm:p-8";

export default function PrivacyPolicyPage() {
  return (
    <SiteShell>
      <InfoPage
        eyebrow="Legal"
        title="Privacy Policy"
        description="How information may be handled when you use this website or contact the store."
      >
        <p className="rounded-2xl border border-[var(--color-secondary)] bg-[var(--color-background-main)] p-4 text-sm leading-relaxed text-[var(--color-text-dark)]">
          Draft for store-owner and legal review. Confirm that this reflects
          actual business practices before publishing.
        </p>
        <section className={sectionClass}>
          <h2 className="mb-3 font-poppins text-xl font-bold text-[var(--color-text-dark)]">
            Information on this website
          </h2>
          <p className="leading-relaxed text-[var(--color-text-dark)]/75">
            This website currently provides information and links to contact
            the store; it does not offer an account or online checkout. If you
            use WhatsApp, telephone, or email links, the information you share
            is handled by those services and the store.
          </p>
        </section>
        <section className={sectionClass}>
          <h2 className="mb-3 font-poppins text-xl font-bold text-[var(--color-text-dark)]">
            Analytics
          </h2>
          <p className="leading-relaxed text-[var(--color-text-dark)]/75">
            If Google Analytics is configured, this site records aggregate
            interaction events for WhatsApp, phone, directions, and medicine
            enquiries. Event data does not include search terms, prescription
            details, or other information entered into enquiry messages.
            Google Analytics may use cookies or similar technologies; the
            store should review and update this draft to match its live
            configuration and applicable requirements.
          </p>
        </section>
        <section className={sectionClass}>
          <h2 className="mb-3 font-poppins text-xl font-bold text-[var(--color-text-dark)]">
            Third-party services
          </h2>
          <p className="leading-relaxed text-[var(--color-text-dark)]/75">
            The contact page embeds Google Maps. Third-party providers may
            process technical or location-related information under their own
            policies when their content is loaded.
          </p>
        </section>
        <section className={sectionClass}>
          <h2 className="mb-3 font-poppins text-xl font-bold text-[var(--color-text-dark)]">
            Questions
          </h2>
          <p className="leading-relaxed text-[var(--color-text-dark)]/75">
            Contact the store using the details on the{" "}
            <Link className="font-semibold text-[var(--color-primary)] underline" href="/contact">
              contact page
            </Link>{" "}
            for privacy-related questions. The store should add its retention,
            access, and request-handling procedures before publishing this
            policy.
          </p>
        </section>
      </InfoPage>
    </SiteShell>
  );
}

import { InfoPage } from "@/components/InfoPage";
import { SiteShell } from "@/components/SiteShell";
import { createPageMetadata } from "@/data/seo";

export const metadata = createPageMetadata({
  title: "Return Policy",
  description:
    "Read the draft return and refund information for Lodhi Medical Store in Faridabad.",
  path: "/return-policy",
});

export default function ReturnPolicyPage() {
  return (
    <SiteShell>
      <InfoPage
        eyebrow="Legal"
        title="Return Policy"
        description="Information about returns and refunds for purchases made directly with the store."
      >
        <p className="rounded-2xl border border-[var(--color-secondary)] bg-[var(--color-background-main)] p-4 text-sm leading-relaxed text-[var(--color-text-dark)]">
          Draft pending confirmation by the store. The website does not
          currently process purchases, returns, or refunds.
        </p>
        <section className="rounded-3xl border border-[var(--color-background-alt)] bg-[var(--color-background-alt)] p-6 sm:p-8">
          <h2 className="mb-3 font-poppins text-xl font-bold text-[var(--color-text-dark)]">
            Contact the store first
          </h2>
          <p className="leading-relaxed text-[var(--color-text-dark)]/75">
            For a return, exchange, or refund request related to a store
            purchase, contact the store directly with the purchase details
            before bringing an item back. Eligibility, timelines, required
            documentation, and refund methods must be confirmed by the store
            and handled in accordance with applicable requirements.
          </p>
        </section>
        <section className="rounded-3xl border border-[var(--color-background-alt)] bg-[var(--color-background-alt)] p-6 sm:p-8">
          <h2 className="mb-3 font-poppins text-xl font-bold text-[var(--color-text-dark)]">
            Policy details to confirm
          </h2>
          <p className="leading-relaxed text-[var(--color-text-dark)]/75">
            Before this policy is published as final, the store should confirm
            its rules for medicines, sealed and temperature-sensitive products,
            damaged or incorrect items, time limits, and refund processing.
          </p>
        </section>
      </InfoPage>
    </SiteShell>
  );
}

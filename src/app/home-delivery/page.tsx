import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/InfoPage";
import { SiteShell } from "@/components/SiteShell";
import { createPageMetadata } from "@/data/seo";
import { createWhatsAppLink, WHATSAPP_MESSAGES } from "@/data/constants";

export const metadata: Metadata = createPageMetadata({
  title: "Medicine Home Delivery in Faridabad",
  description:
    "Ask Lodhi Medical Store in Sector 52, Faridabad about medicine availability, local delivery coverage, and timing.",
  path: "/home-delivery",
});

export default function HomeDeliveryPage() {
  return (
    <SiteShell>
      <InfoPage
        eyebrow="Local delivery enquiries"
        title="Medicine Home Delivery in Faridabad"
        description="Contact Lodhi Medical Store near Chacha Chowk to ask about product availability and delivery options in Faridabad."
      >
        <section className="rounded-3xl border border-[var(--color-background-alt)] bg-[var(--color-background-alt)] p-6 sm:p-8">
          <h2 className="mb-3 font-poppins text-xl font-bold text-[var(--color-text-dark)]">
            Check delivery coverage and timing
          </h2>
          <p className="leading-relaxed text-[var(--color-text-dark)]/75">
            Delivery areas, availability, and timing must be confirmed directly
            with the store. Share only the information needed to ask about an
            order; do not send prescription or other sensitive health
            information through website analytics.
          </p>
        </section>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href={createWhatsAppLink(WHATSAPP_MESSAGES.order)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-[var(--color-background-main)] transition-opacity hover:opacity-90"
          >
            Ask about delivery on WhatsApp
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-secondary)]"
          >
            Store location and contact
          </Link>
        </div>
      </InfoPage>
    </SiteShell>
  );
}

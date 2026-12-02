import Link from "next/link";
import { ArrowRight, MessageCircle, PackageSearch, MapPin } from "lucide-react";
import { createWhatsAppLink, WHATSAPP_MESSAGES } from "../data/constants";

const steps = [
  {
    icon: MessageCircle,
    title: "Send an enquiry",
    description:
      "Message the store to ask about a product, service, or current offer.",
    label: "WhatsApp the store",
    href: createWhatsAppLink(WHATSAPP_MESSAGES.order),
    external: true,
  },
  {
    icon: PackageSearch,
    title: "Confirm availability",
    description:
      "Product range, pricing, and offer terms can change; confirm details before ordering.",
    label: "Browse categories",
    href: "/categories",
    external: false,
  },
  {
    icon: MapPin,
    title: "Plan your visit",
    description:
      "Check the listed address, opening hours, and checkup availability with the store.",
    label: "Contact details",
    href: "/contact",
    external: false,
  },
];

export function CustomerGuide() {
  return (
    <section className="border-t border-[var(--color-background-alt)] bg-[var(--color-background-alt)] py-16 sm:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <p className="mb-3 inline-flex rounded-full bg-[var(--color-secondary)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
            Helpful Information
          </p>
          <h2 className="mb-3 font-poppins text-3xl font-bold text-[var(--color-text-dark)] sm:text-4xl">
            Before you <span className="text-[var(--color-primary)]">order or visit</span>
          </h2>
          <p className="text-sm leading-relaxed text-[var(--color-text-dark)]/70 sm:text-base">
            A few quick steps help confirm current store details and availability.
          </p>
        </header>

        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <article
                key={step.title}
                className="flex h-full flex-col rounded-2xl border border-[var(--color-secondary)] bg-[var(--color-background-main)] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-secondary)] text-[var(--color-primary)]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mb-2 font-poppins text-lg font-bold text-[var(--color-text-dark)]">
                  {step.title}
                </h3>
                <p className="mb-6 flex-1 text-sm leading-relaxed text-[var(--color-text-dark)]/70">
                  {step.description}
                </p>
                <Link
                  href={step.href}
                  target={step.external ? "_blank" : undefined}
                  rel={step.external ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)] hover:underline"
                >
                  {step.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

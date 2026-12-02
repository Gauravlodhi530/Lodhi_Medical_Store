"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Activity, PackageSearch, MessageCircle, Truck } from "lucide-react";

const waysToConnect = [
  {
    icon: PackageSearch,
    title: "Explore products",
    description:
      "Browse the listed medicine, personal care, and healthcare product categories.",
    href: "/categories",
  },
  {
    icon: Activity,
    title: "Ask about checkups",
    description:
      "Contact the store to confirm which basic health checks are currently available.",
    href: "/health-checkups",
  },
  {
    icon: Truck,
    title: "Check delivery options",
    description:
      "Confirm delivery coverage and timing directly with the store.",
    href: "/contact",
  },
  {
    icon: MessageCircle,
    title: "Get in touch",
    description:
      "Use WhatsApp, phone, or email to ask about current products and services.",
    href: "/contact",
  },
];

export function WhyChooseUs() {
  return (
    <section className="border-t border-[var(--color-background-alt)] bg-[var(--color-background-alt)] py-16 sm:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 inline-flex rounded-full bg-[var(--color-secondary)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
            Helpful Store Links
          </p>
          <h2 className="mb-4 font-poppins text-3xl font-bold text-[var(--color-text-dark)] md:text-4xl">
            How can we <span className="text-[var(--color-primary)]">help?</span>
          </h2>
          <p className="text-base leading-relaxed text-[var(--color-text-dark)]/70 sm:text-lg">
            Check current product and service details directly with the store.
          </p>
        </header>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {waysToConnect.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
              >
                <Link
                  href={item.href}
                  className="group flex h-full flex-col rounded-2xl border border-[var(--color-secondary)] bg-[var(--color-background-main)] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
                >
                  <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-secondary)] text-[var(--color-primary)] transition-transform group-hover:scale-105">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="mb-2 font-poppins text-lg font-bold text-[var(--color-text-dark)] group-hover:text-[var(--color-primary)]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-text-dark)]/70">
                    {item.description}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

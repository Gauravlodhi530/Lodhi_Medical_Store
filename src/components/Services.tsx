"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  services,
  createWhatsAppLink,
  WHATSAPP_MESSAGES,
} from "../data/constants";
import { ChevronRight, ArrowUpRight, Truck } from "lucide-react";

export function Services({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: "easeOut" },
    },
  };

  const handleServiceInquiry = (serviceTitle: string) => {
    window.open(
      createWhatsAppLink(WHATSAPP_MESSAGES.service(serviceTitle)),
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <section id="services" className="py-20 bg-[var(--color-background-main)] border-t border-[var(--color-background-alt)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-secondary)] text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider mb-3">
            Healthcare Offerings
          </div>
          <Heading className="font-poppins font-bold text-3xl md:text-4xl text-[var(--color-text-dark)] mb-4">
            Our <span className="text-[var(--color-primary)]">Services</span>
          </Heading>
          <p className="text-base sm:text-lg text-[var(--color-text-dark)]/70 leading-relaxed">
            Explore the products and services listed here. Contact the store to confirm current availability and details.
          </p>
        </div>

        <div className="mb-10 grid overflow-hidden rounded-3xl border border-[var(--color-background-alt)] bg-[var(--color-background-alt)] md:grid-cols-2">
          <div className="relative min-h-56 sm:min-h-72">
            <Image
              src="/images/service-care.webp"
              alt="Illustrative stock photo of a laptop and stethoscope representing digital healthcare support."
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col items-start justify-center p-6 sm:p-8 lg:p-10">
            <h3 className="mb-3 font-poppins text-xl font-bold text-[var(--color-text-dark)] sm:text-2xl">
              Everyday healthcare essentials
            </h3>
            <p className="mb-5 text-sm leading-relaxed text-[var(--color-text-dark)]/70">
              Browse the services below and contact the store to confirm current availability and details.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-secondary)]"
            >
              Contact the store
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div key={service.title} variants={itemVariants}>
                <div
                  className="group h-full p-7 rounded-2xl bg-[var(--color-background-alt)] border border-[var(--color-background-alt)] hover:border-[var(--color-secondary)] shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Icon container */}
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className="w-14 h-14 rounded-2xl bg-[var(--color-secondary)] border border-[var(--color-secondary)] flex items-center justify-center text-[var(--color-primary)] group-hover:scale-110 group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-background-main)] transition-all duration-300"
                      >
                        <Icon className="w-7 h-7 transition-colors" />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleServiceInquiry(service.title)}
                        data-analytics-event="medicine_inquiry"
                        aria-label={`Inquire about ${service.title}`}
                        className="w-8 h-8 rounded-full bg-[var(--color-background-main)] flex items-center justify-center text-[var(--color-text-dark)]/50 group-hover:text-[var(--color-primary)] group-hover:bg-[var(--color-secondary)] transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Title */}
                    <h3 className="font-poppins font-bold text-xl text-[var(--color-text-dark)] mb-2.5 group-hover:text-[var(--color-primary)] transition-colors">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-[var(--color-text-dark)]/70 text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>

                  {/* Interactive Footer Button */}
                  <div className="pt-4 border-t border-[var(--color-background-main)] flex items-center justify-between text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => handleServiceInquiry(service.title)}
                      data-analytics-event="medicine_inquiry"
                      className="text-[var(--color-primary)] hover:opacity-80 flex items-center gap-1 group-hover:gap-1.5 transition-all"
                    >
                      <span>Inquire on WhatsApp</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[var(--color-text-dark)]/50 text-[11px]">Confirm availability</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-10 grid overflow-hidden rounded-3xl border border-(--color-secondary) bg-(--color-background-main) shadow-lg md:grid-cols-2 sm:mt-12"
        >
          <div className="relative min-h-56 sm:min-h-72">
            <Image
              src="/images/home-delivery.webp"
              alt="Illustrative stock photo of a reusable paper bag representing a delivery package."
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
           
          </div>
          <div className="flex flex-col items-start justify-center p-6 sm:p-8 lg:p-10">
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-(--color-secondary) px-3 py-1 text-xs font-bold uppercase tracking-wider text-(--color-primary)">
              <Truck className="h-3.5 w-3.5" aria-hidden="true" />
              Home delivery
            </div>
            <h2 className="mb-3 font-poppins text-xl font-bold text-(--color-text-dark) sm:text-2xl">
              Healthcare essentials, made easier
            </h2>
            <p className="mb-5 text-sm leading-relaxed text-(--color-text-dark)/75">
              Contact the store to check delivery coverage, timings, and product availability.
            </p>
            <Link
              href={createWhatsAppLink(WHATSAPP_MESSAGES.order)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-(--color-primary) px-5 py-3 text-sm font-semibold text-(--color-background-main) transition-opacity hover:opacity-90"
            >
              Ask about delivery
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

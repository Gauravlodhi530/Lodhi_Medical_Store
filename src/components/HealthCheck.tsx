"use client";

import { motion, Variants } from "framer-motion";
import { Activity, Heart, Scale, CalendarCheck, CheckCircle2, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { createWhatsAppLink, WHATSAPP_MESSAGES } from "../data/constants";

const checkups = [
  {
    icon: Activity,
    title: "Blood Sugar Test",
    price: "₹ 20 ",
    description: "Ask the store whether a blood sugar check is available and confirm the current fee.",
    badge: "Confirm fee",
    isFree: false,
    color: "text-[var(--color-primary)]",
    bgColor: "bg-[var(--color-secondary)]",
    border: "border-[var(--color-secondary)]"
  },
  {
    icon: Heart,
    title: "Blood Pressure Check",
    price: "FREE",
    description: "Ask whether the complimentary blood pressure check is currently available.",
    badge: "Free Service",
    isFree: true,
    color: "text-[var(--color-status-success)]",
    bgColor: "bg-[var(--color-secondary)]",
    border: "border-[var(--color-secondary)]"
  },
  {
    icon: Scale,
    title: "Weight Check",
    price: "FREE",
    description: "Ask the store about current availability and any fee for a weight check.",
    badge: "Confirm details",
    isFree: true,
    color: "text-[var(--color-status-success)]",
    bgColor: "bg-[var(--color-secondary)]",
    border: "border-[var(--color-secondary)]"
  },
];

export function HealthCheck({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -15 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: "easeOut" } },
  };

  const bookUrl = createWhatsAppLink(WHATSAPP_MESSAGES.healthCheck);

  return (
    <section id="health-checkup" className="py-20 bg-[var(--color-background-main)] border-t border-[var(--color-background-alt)] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-[var(--color-secondary)]/40 rounded-full blur-[100px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* Left Text & Value Props */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-secondary)] text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider mb-4">
              <Clock className="w-3.5 h-3.5 text-[var(--color-primary)]" />
              <span>Basic checks • Confirm availability</span>
            </div>

            <Heading className="font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl text-[var(--color-text-dark)] mb-5 leading-tight">
              In-Store <span className="text-[var(--color-primary)]">Health Checkups</span>
            </Heading>

            <p className="text-base sm:text-lg text-[var(--color-text-dark)]/70 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Ask about blood sugar and BP check availability near Chacha Chowk in Faridabad, including current fees and whether an appointment is needed. These checks are not a substitute for professional medical care.
            </p>

            <figure className="relative mb-8 aspect-[16/9] overflow-hidden rounded-2xl border border-[var(--color-background-alt)] shadow-sm">
              <Image
                src="/images/health-check.webp"
                alt="Illustrative stock photo of a healthcare worker measuring a patient's blood pressure."
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
           
            </figure>

            {/* Feature Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 max-w-lg mx-auto lg:mx-0 text-left">
              <div className="flex items-center gap-2 text-sm text-[var(--color-text-dark)]">
                <CheckCircle2 className="w-4 h-4 text-[var(--color-status-success)] shrink-0" />
                <span>Ask about available checks</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-[var(--color-text-dark)]">
                <CheckCircle2 className="w-4 h-4 text-[var(--color-status-success)] shrink-0" />
                <span>Confirm fees before visiting</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-[var(--color-text-dark)]">
                <CheckCircle2 className="w-4 h-4 text-[var(--color-status-success)] shrink-0" />
                <span>Check appointment availability</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-[var(--color-text-dark)]">
                <CheckCircle2 className="w-4 h-4 text-[var(--color-status-success)] shrink-0" />
                <span>Seek professional medical advice when needed</span>
              </div>
            </div>

            <div className="hidden lg:block">
              <Link
                href={bookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[var(--color-primary)] px-8 py-4 text-base font-semibold text-[var(--color-)] shadow-lg shadow-[var(--color-primary)]/20 transition-all hover:scale-[1.02] hover:opacity-90"
              >
                <CalendarCheck className="mr-2 h-5 w-5 text-[var(--color-secondary)]" aria-hidden="true" />
                Book Health Check
              </Link>
            </div>
          </div>

          {/* Right Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex-1 w-full max-w-xl mx-auto lg:mx-0 space-y-4"
          >
            {checkups.map((checkup) => {
              const Icon = checkup.icon;
              return (
                <motion.div key={checkup.title} variants={itemVariants}>
                  <div className={`p-5 sm:p-6 rounded-2xl bg-[var(--color-background-alt)] border ${checkup.border} shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${checkup.bgColor} shrink-0 group-hover:scale-105 transition-transform duration-300`}>
                        <Icon className={`w-6 h-6 ${checkup.color}`} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-poppins font-bold text-lg text-[var(--color-text-dark)]">
                            {checkup.title}
                          </h3>
                        </div>
                        <p className="text-xs sm:text-sm text-[var(--color-text-dark)]/70 leading-relaxed max-w-xs">
                          {checkup.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-[var(--color-background-main)]">
                      <span className="sm:hidden text-xs text-[var(--color-text-dark)]/60">{checkup.badge}</span>
                      <span
                        className={`inline-flex items-center justify-center font-poppins font-bold text-base px-4 py-1.5 rounded-full ${
                          checkup
                            ? "bg-[var(--color-status-success)] text-[var(--color-background-main)] shadow-xs"
                            : "bg-[var(--color-secondary)] text-[var(--color-primary)] border border-[var(--color-secondary)]"
                        }`}
                      >
                        {checkup.price}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
           
            
            {/* Mobile CTA */}
            <div className="mt-8 text-center lg:hidden">
              <Link
                href={bookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-full bg-[var(--color-primary)] px-8 py-4 text-base font-semibold text-[var(--color-background-main)] shadow-lg shadow-[var(--color-primary)]/20 transition-opacity hover:opacity-90"
              >
                <CalendarCheck className="mr-2 h-5 w-5" aria-hidden="true" />
                Book Health Check
              </Link>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  HeartPulse,
  Leaf,
  MessageCircle,
  Percent,
  Phone,
  Pill,
  Scissors,
  Sparkles,
  Truck,
} from "lucide-react";
import {
  createWhatsAppLink,
  PHONE_LINK,
  WHATSAPP_MESSAGES,
} from "../data/constants";

const productCategories = [
  { label: "Allopathic", icon: Pill },
  { label: "Ayurvedic", icon: Leaf },
  { label: "Surgical", icon: Scissors },
  { label: "Cosmetics", icon: Sparkles },
];

export function DiscountBanner() {
  const orderUrl = createWhatsAppLink(WHATSAPP_MESSAGES.order);

  return (
    <section className="py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="relative grid overflow-hidden rounded-3xl border border-[#ffc928]/70 bg-[linear-gradient(120deg,#061d5b_0%,#0050bd_55%,#073a91_100%)] shadow-2xl shadow-[#061d5b]/30 lg:grid-cols-2"
        >
          <div className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -left-10 -top-14 h-44 w-44 rounded-full border border-white/10" />

          <div className="relative z-10 flex flex-col items-center px-6 py-10 text-center sm:px-10 sm:py-12 lg:items-start lg:px-12 lg:py-14 lg:text-left">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white">
              <Sparkles
                className="h-3.5 w-3.5 text-[#ffc928]"
                aria-hidden="true"
              />
              <span>Special Healthcare Savings</span>
            </div>

            <h2 className="mb-3 font-poppins font-bold leading-[0.95] tracking-tight">
              <span className="block text-5xl text-[#ffc928] sm:text-6xl md:text-7xl">
                5% to 50%
              </span>
              <span className="mt-2 block text-3xl text-white sm:text-4xl">
                OFF
              </span>
            </h2>

            <p className="max-w-xl text-base font-medium leading-relaxed text-white/90 sm:text-lg">
              Save More on Medicines &amp; Healthcare Products
            </p>

            <div className="mt-6 grid w-full max-w-xl grid-cols-2 gap-2.5 sm:grid-cols-4">
              {productCategories.map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-2.5 py-3 text-xs font-semibold text-white sm:flex-col sm:gap-1.5 sm:py-3.5"
                >
                  <Icon
                    className="h-4 w-4 shrink-0 text-[#ffc928]"
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-white/90">
              <Truck
                className="h-4 w-4 text-[#ffc928]"
                aria-hidden="true"
              />
              <span>Home Delivery Available</span>
            </div>

            <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                href={orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ffc928] px-6 py-3.5 text-sm font-bold text-[#1a2f64] shadow-lg shadow-black/15 transition-all hover:scale-[1.03] hover:bg-[#ffda57] active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Order on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={PHONE_LINK}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Now</span>
              </Link>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-white/70">
              Ask the store to confirm eligible products, offer details, and
              delivery coverage.
            </p>
          </div>

          <div className="relative min-h-[20rem] px-5 pb-8 sm:min-h-[25rem] sm:px-8 sm:pb-10 lg:min-h-full lg:px-8 lg:py-8">
            <div className="absolute inset-5 overflow-hidden rounded-3xl border border-white/20 bg-[#04353D]/35 shadow-xl sm:inset-x-8 sm:inset-y-8 lg:inset-8">
              <Image
                src="/images/special-offer.webp"
                alt="Illustrative stock photo of medicine blister packs and tablets."
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061d5b]/70 via-transparent to-[#061d5b]/10" />
              <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#061d5b]/60 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm sm:left-6 sm:top-6">
                <Percent
                  className="h-3.5 w-3.5 text-[#ffc928]"
                  aria-hidden="true"
                />
                Healthcare essentials
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 sm:bottom-6 sm:left-6 sm:right-6">
                
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/30 bg-[#ffc928] text-[#061d5b] shadow-lg sm:h-14 sm:w-14"
                  aria-hidden="true"
                >
                  <HeartPulse className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>
              </div>
            </div>

            
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { createWhatsAppLink, WHATSAPP_MESSAGES, PHONE_LINK } from "../data/constants";

import {
  MessageCircle,
  Phone,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Award,
} from "lucide-react";
import { motion, Variants } from "framer-motion";

export function Hero() {
  const fadeUpVariant: Variants = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section id="home" className="relative pt-6 lg:pt-10 overflow-hidden bg-linear-to-b from-(--color-background-alt)/60 via-(--color-background-main) to-(--color-background-main)">
      <div className="pointer-events-none object-center w-full  absolute inset-0 z-0 h-full">
        <Image
          src="/lodhi-medical-store-faridabad.webp.png"
          alt=""
          fill
          className="object-cover object-center opacity-5 "
        />
      </div>


      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Main 2-Column Responsive Hero Grid */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 lg:items-end">

          {/* Left Column: Heading, Value Prop, Categories & CTAs (7 cols) */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
            }}
            className="lg:col-span-6 max-w-2xl text-center lg:text-left mx-auto lg:mx-0 mb-10"
          >
            {/* Store Status Badge */}
            <motion.div variants={fadeUpVariant} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-(--color-background-main) text-(--color-primary) border border-(--color-secondary) font-medium text-xs sm:text-sm mb-5 shadow-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-(--color-status-success) animate-pulse" />
              <Clock className="w-3.5 h-3.5 text-(--color-primary)" />
              <span>Store hours</span>
              <span className="text-(--color-primary)/40">•</span>
              <span className="text-(--color-primary) font-semibold">8:00 AM - 11:00 PM</span>
            </motion.div>

            {/* Primary Headline */}
            <motion.h1 variants={fadeUpVariant} className="text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-bold font-poppins text-(--color-text-dark) tracking-tight leading-[1.14] mb-5">
              Your Trusted <br className="hidden sm:block" />
              <span className="text-(--color-primary)">Medical Store in Faridabad</span>
            </motion.h1>

            {/* Subtitle / Description */}
            <motion.p variants={fadeUpVariant} className="text-base sm:text-lg text-(--color-text-dark)/80 leading-relaxed mb-6 font-normal max-w-xl mx-auto lg:mx-0">
              Genuine medicines and healthcare products near Chacha Chowk, Sector 52. Contact us to confirm availability and delivery options.
            </motion.p>
           

            {/* Product Category Checklist Badges */}
            <motion.div variants={fadeUpVariant} className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-2.5 text-xs sm:text-sm font-medium mb-8">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-(--color-background-main) text-(--color-text-dark) border border-(--color-secondary) shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-(--color-status-success) shrink-0" />
                Medicines
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-(--color-background-main) text-(--color-text-dark) border border-(--color-secondary) shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-(--color-status-success) shrink-0" />
                Surgical
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-(--color-background-main) text-(--color-text-dark) border border-(--color-secondary) shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-(--color-status-success) shrink-0" />
                Cosmetics
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-(--color-background-main) text-(--color-text-dark) border border-(--color-secondary) shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-(--color-status-success) shrink-0" />
                Ayurvedic
              </span>
            </motion.div>

            {/* Call To Action Buttons */}
            <motion.div variants={fadeUpVariant} className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 sm:gap-4 mb-8">
              <Link
                href={createWhatsAppLink(WHATSAPP_MESSAGES.order)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:py-4 bg-(--color-status-success) text-(--color-background-main) rounded-full font-semibold text-sm sm:text-base hover:opacity-90 transition-all hover:scale-[1.02] shadow-lg shadow-(--color-status-success)/25 active:scale-[0.98]"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Order on WhatsApp</span>
              </Link>
              <Link
                href={PHONE_LINK}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:py-4 bg-(--color-background-main) text-(--color-primary) border-2 border-(--color-primary) rounded-full font-semibold text-sm sm:text-base hover:bg-(--color-secondary) transition-all hover:scale-[1.02] shadow-sm active:scale-[0.98]"
              >
                <Phone className="h-5 w-5 text-(--color-primary)" />
                <span>Call Now</span>
              </Link>
            </motion.div>

            {/* Inline Trust Highlights Bar */}
            <motion.div variants={fadeUpVariant} className="pt-6 border-t border-(--color-secondary) grid grid-cols-3 gap-3 sm:gap-4 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-(--color-secondary) flex items-center justify-center text-(--color-primary) shrink-0">
                  <ShieldCheck className="w-4 h-4 text-(--color-primary)" />
                </div>
                <div>
                  <p className="font-bold text-xs sm:text-sm text-(--color-text-dark) leading-tight">Product Range</p>
                  <p className="text-[11px] text-(--color-text-dark)/70 hidden sm:block">Browse categories</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-(--color-secondary) flex items-center justify-center text-(--color-primary) shrink-0">
                  <Clock className="w-4 h-4 text-(--color-primary)" />
                </div>
                <div>
                  <p className="font-bold text-xs sm:text-sm text-(--color-text-dark) leading-tight">Delivery Options</p>
                  <p className="text-[11px] text-(--color-text-dark)/70 hidden sm:block">Confirm coverage</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-(--color-secondary) flex items-center justify-center text-(--color-primary) shrink-0">
                  <Award className="w-4 h-4 text-(--color-primary)" />
                </div>
                <div>
                  <p className="font-bold text-xs sm:text-sm text-(--color-text-dark) leading-tight">Healthcare Support</p>
                  <p className="text-[11px] text-(--color-text-dark)/70 hidden sm:block">Contact the store</p>
                </div>
              </div>
            </motion.div>

          </motion.div>

          {/* Right Column: illustrative healthcare photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="lg:col-span-6 relative mx-auto  lg:mx-0 w-full max-w-lg sm:max-w-xl lg:max-w-none lg:scale-105 lg:origin-bottom-right"
          >


            <div className="relative w-full h-90 sm:h-120 lg:h-[36rem] overflow-hidden">
              <Image
                src="/healthcare-professional-illustration.webp"
                alt="Illustrative stock photo of a healthcare professional using a mobile phone."
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain object-bottom"
              />
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

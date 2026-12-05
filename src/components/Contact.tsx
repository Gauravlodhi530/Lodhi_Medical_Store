"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, Clock } from "lucide-react";
import {
  createWhatsAppLink,
  WHATSAPP_MESSAGES,
  PHONE_LINK,
  PHONE_DISPLAY,
  DIRECTIONS_LINK,
} from "../data/constants";
import Link from "next/link";
import { BUSINESS_ADDRESS } from "../data/site";

export function Contact({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  const mapEmbedUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d219.44355492198417!2d77.27764746455375!3d28.355920524908225!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cdf6a457d6b55%3A0x71df1dd777685c7a!2sLodhi%20Medical%20Store!5e0!3m2!1sen!2sin!4v1796188206724!5m2!1sen!2sin";

  return (
    <section id="contact" className="py-20 bg-[var(--color-background-main)] border-t border-[var(--color-background-alt)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-secondary)] text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider mb-3">
            Store Location & Connect
          </div>
          <Heading className="font-poppins font-bold text-3xl md:text-4xl text-[var(--color-text-dark)] mb-4">
            Contact <span className="text-[var(--color-primary)]">Lodhi Medical Store</span>
          </Heading>
          <p className="text-base sm:text-lg text-[var(--color-text-dark)]/70 leading-relaxed">
            Visit our pharmacy near Chacha Chowk or contact us about healthcare products in Sanjay Enclave, Faridabad.
          </p>
          <p className="mt-3 text-xs leading-relaxed text-[var(--color-text-dark)]/60 sm:text-sm">
            Please confirm the listed address, opening hours, and service availability with the store before travelling.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch max-w-8xl mx-auto">
          
          {/* Contact Details Card (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="h-full  p-8 sm:p-10 rounded-3xl bg-[var(--color-background-alt)] border border-[var(--color-background-alt)] shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h3 className="font-poppins font-bold text-2xl text-[var(--color-text-dark)]">
                    Contact Information
                  </h3>
                </div>
                
                <div className="space-y-6">
                  {/* Address */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[var(--color-secondary)] flex items-center justify-center shrink-0 text-[var(--color-primary)] border border-[var(--color-secondary)]">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-poppins font-semibold text-[var(--color-text-dark)] text-base mb-1">Store Address</p>
                      <p className="text-[var(--color-text-dark)]/80 leading-relaxed text-sm">
                       {BUSINESS_ADDRESS}
                      </p>
                    </div>
                  </div>
                

                  {/* Hours */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[var(--color-secondary)] flex items-center justify-center shrink-0 text-[var(--color-primary)] border border-[var(--color-secondary)]">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-poppins font-semibold text-[var(--color-text-dark)] text-base mb-1">Opening Hours</p>
                      <p className="text-[var(--color-text-dark)]/80 text-sm">
                        Monday - Sunday<br />
                        7:00 AM - 11:00 PM
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[var(--color-secondary)] flex items-center justify-center shrink-0 text-[var(--color-primary)] border border-[var(--color-secondary)]">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-poppins font-semibold text-[var(--color-text-dark)] text-base mb-1">Phone Number</p>
                      <Link href={PHONE_LINK} className="text-[var(--color-text-dark)] font-semibold hover:text-[var(--color-primary)] transition-colors text-sm">
                        {PHONE_DISPLAY}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-10 pt-6 border-t border-[var(--color-background-main)] flex flex-col sm:flex-row gap-3">
                <Link
                  href={DIRECTIONS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <span className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-[var(--color-primary)] text-[var(--color-primary)] rounded-xl font-semibold text-sm hover:bg-[var(--color-secondary)] transition-all">
                    <MapPin className="w-4 h-4" />
                    <span>Get Directions</span>
                  </span>
                </Link>
                <Link
                  href={createWhatsAppLink(WHATSAPP_MESSAGES.contact)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <span className="w-full flex items-center justify-center gap-2 px-5 py-3.5 bg-[var(--color-status-success)] text-[var(--color-background-main)] rounded-xl font-semibold text-sm hover:opacity-90 transition-all hover:scale-[1.02] shadow-md shadow-[var(--color-status-success)]/20">
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Us</span>
                  </span>
                </Link>
                <Link href={PHONE_LINK} className="flex-1">
                  <span className="w-full flex items-center justify-center gap-2 px-5 py-3.5 bg-[var(--color-primary)] text-[var(--color-background-main)] rounded-xl font-semibold text-sm hover:opacity-90 transition-all hover:scale-[1.02] shadow-md shadow-[var(--color-primary)]/20">
                    <Phone className="w-4 h-4" />
                    <span>Call Us Now</span>
                  </span>
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Google Maps Card (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-6 h-full min-h-[380px] lg:min-h-full rounded-3xl overflow-hidden shadow-md border border-[var(--color-background-alt)] relative bg-[var(--color-background-alt)]"
          >
            <iframe
              src={mapEmbedUrl}
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Google Maps location for Lodhi Medical Store"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

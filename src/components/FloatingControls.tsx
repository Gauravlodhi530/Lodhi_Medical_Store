"use client";

import { memo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, MessageCircle, Phone } from "lucide-react";
import { createWhatsAppLink, WHATSAPP_MESSAGES, PHONE_LINK } from "../data/constants";

export const FloatingControls = memo(function FloatingControls() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }; 

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-auto">
      {/* WhatsApp Quick Order Button with Pulse Ring */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.8, type: "spring", stiffness: 200, damping: 20 }}
        className="relative group"
      >
        {/* Hover Tooltip */}
        <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 hidden md:group-hover:flex items-center px-3 py-1.5 rounded-xl bg-[var(--color-text-dark)] text-[var(--color-background-main)] text-xs font-semibold whitespace-nowrap shadow-xl border border-[var(--color-background-alt)] pointer-events-none transition-opacity">
          Ask about delivery coverage and timing
        </div>

        <a
          href={createWhatsAppLink(WHATSAPP_MESSAGES.order)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Order on WhatsApp"
          className="relative flex items-center justify-center w-14 h-14 bg-[var(--color-status-success)] text-[var(--color-background-main)] rounded-full shadow-lg shadow-[var(--color-status-success)]/30 hover:opacity-90 hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          {/* Subtle ring pulse */}
          <span className="absolute -inset-1 rounded-full bg-[var(--color-status-success)]/25 animate-ping pointer-events-none" />
          <MessageCircle className="w-7 h-7 relative z-10" />
        </a>
      </motion.div>

      {/* Quick Phone Call Button - Mobile Only */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.9, type: "spring", stiffness: 200, damping: 20 }}
        className="md:hidden"
      >
        <a
          href={PHONE_LINK}
          aria-label="Call Store Now"
          className="flex items-center justify-center w-14 h-14 bg-[var(--color-primary)] text-[var(--color-background-main)] rounded-full shadow-lg shadow-[var(--color-primary)]/30 hover:opacity-90 hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          <Phone className="w-6 h-6" />
        </a>
      </motion.div>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
          >
            <button
              onClick={scrollToTop}
              className="w-11 h-11 bg-[var(--color-background-main)] text-[var(--color-primary)] border border-[var(--color-background-alt)] rounded-full flex items-center justify-center shadow-md hover:bg-[var(--color-secondary)] transition-colors cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

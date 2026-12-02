"use client";

import { memo, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Menu, 
  X, 
  Phone, 
  MessageCircle, 
  Search, 
  ChevronRight
} from "lucide-react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";

import {
  links as navLinks,
  createWhatsAppLink,
  WHATSAPP_MESSAGES,
  PHONE_LINK,
} from "../data/constants";

export const Navbar = memo(function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.open(
        createWhatsAppLink(WHATSAPP_MESSAGES.productAvailability(searchQuery.trim())),
        "_blank",
        "noopener,noreferrer",
      );
    }
  };

  return (
    <>
      {/* Main Header */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-[var(--color-background-main)]/95 backdrop-blur-md shadow-md border-b border-[var(--color-background-alt)]"
            : "bg-[var(--color-background-main)] border-b border-[var(--color-background-alt)]"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between gap-4 lg:gap-8">
            
            {/* Logo & Brand Identity */}
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="flex items-center gap-3 group">
                <div className="relative w-15 h-15 sm:w-16 sm:h-16 rounded-xl p-1 flex items-center justify-center transition-transform group-hover:scale-105 shadow-sm">
                  <Image
                    src="/lodhi-medical-store-logo.webp"
                    alt="Lodhi Medical Store Logo"
                    width={40}
                    height={40}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <span className="font-poppins font-bold text-lg sm:text-xl text-[var(--color-text-dark)] tracking-tight flex items-center gap-1">
                    Lodhi <span className="text-[var(--color-primary)]">Medical</span> Store
                  </span>
                  <span className="hidden sm:block text-[11px] text-[var(--color-text-dark)]/70 tracking-wider font-medium uppercase">
                    Pharmacy & Healthcare
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-[var(--color-text-dark)] hover:text-[var(--color-primary)] font-medium transition-colors text-sm tracking-wide py-1 border-b-2 border-transparent hover:border-[var(--color-primary)]"
                >
                  {link.name}
                </Link>
              ))}
            
            
            </nav>

            {/* CTA Buttons - Desktop */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href={createWhatsAppLink(WHATSAPP_MESSAGES.order)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--color-status-success)] text-[var(--color-background-main)] rounded-full font-semibold text-sm hover:opacity-90 transition-all hover:shadow-md hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Order</span>
              </Link>
              <Link
                href={PHONE_LINK}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--color-primary)] text-[var(--color-background-main)] rounded-full font-semibold text-sm hover:opacity-90 transition-all hover:shadow-md hover:-translate-y-0.5"
              >
                <Phone className="h-4 w-4" />
                <span>Call Store</span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center gap-2">
              <Link
                href={createWhatsAppLink(WHATSAPP_MESSAGES.order)}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-[var(--color-status-success)] text-[var(--color-background-main)] rounded-full"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </Link>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-[var(--color-text-dark)] hover:text-[var(--color-primary)] p-2 rounded-lg border border-[var(--color-background-alt)]"
                aria-expanded={isOpen}
              >
                <span className="sr-only">Toggle menu</span>
                {isOpen ? (
                  <X className="block h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="block h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Slide-down Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden border-t border-[var(--color-background-alt)] bg-[var(--color-background-main)] shadow-2xl overflow-hidden"
            >
              <div className="px-4 py-4 space-y-4">
                {/* Mobile Search Input */}
                <form
                  onSubmit={handleSearchSubmit}
                  className="relative"
                  data-analytics-event="medicine_inquiry"
                >
                  <Search className="absolute left-3.5 top-3 w-4 h-4 text-[var(--color-primary)]" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    aria-label="Search product availability on WhatsApp"
                    placeholder="Search medicines, checkups..."
                    className="w-full pl-10 pr-20 py-2.5 text-sm rounded-xl bg-[var(--color-background-alt)] border border-[var(--color-background-alt)] text-[var(--color-text-dark)]"
                  />
                  <button
                    type="submit"
                    disabled={!searchQuery.trim()}
                    className="absolute right-1.5 top-1.5 rounded-lg bg-[var(--color-primary)] px-3 py-1 text-xs font-medium text-[var(--color-background-main)] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Search
                  </button>
                </form>

                {/* Mobile Links */}
                <div className="space-y-1">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--color-text-dark)] hover:bg-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors"
                    >
                      <span>{link.name}</span>
                      <ChevronRight className="w-4 h-4 text-[var(--color-text-dark)]/40" />
                    </Link>
                  ))}
                  <Link
                    href="/about"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--color-text-dark)] hover:bg-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors"
                  >
                    <span>About Us</span>
                    <ChevronRight className="w-4 h-4 text-[var(--color-text-dark)]/40" />
                  </Link>
                  <Link
                    href="/categories"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--color-text-dark)] hover:bg-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors"
                  >
                    <span>Categories</span>
                    <ChevronRight className="w-4 h-4 text-[var(--color-text-dark)]/40" />
                  </Link>
                  <Link
                    href="/gallery"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--color-text-dark)] hover:bg-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors"
                  >
                    <span>Gallery</span>
                    <ChevronRight className="w-4 h-4 text-[var(--color-text-dark)]/40" />
                  </Link>
                </div>

                {/* Mobile Action Buttons */}
                <div className="pt-2 border-t border-[var(--color-background-alt)] flex flex-col gap-2.5">
                  <Link
                    href={createWhatsAppLink(WHATSAPP_MESSAGES.order)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center gap-2 px-4 py-3 bg-[var(--color-status-success)] text-[var(--color-background-main)] rounded-xl font-semibold text-sm shadow-md"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Order on WhatsApp</span>
                  </Link>
                  <Link
                    href={PHONE_LINK}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center gap-2 px-4 py-3 bg-[var(--color-primary)] text-[var(--color-background-main)] rounded-xl font-semibold text-sm shadow-md"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call Store Now</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Top Scroll Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[var(--color-primary)] origin-[0%] z-[60]"
        style={{ scaleX }}
      />
    </>
  );
});

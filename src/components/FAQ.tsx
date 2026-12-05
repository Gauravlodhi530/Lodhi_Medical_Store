"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "Do you offer home delivery?",
    answer: "Contact the store to confirm current delivery coverage, timing, and options. Delivery details may vary.",
  },
  {
    question: "Do I need a prescription to buy medicines?",
    answer: "Prescription requirements depend on the medicine and applicable rules. Check with an authorized healthcare professional and the store before ordering.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "This website does not have online checkout. Contact the store to confirm which payment methods are currently accepted.",
  },
  {
    question: "What health checkups are available at the store?",
    answer: "The website lists blood pressure, weight, and blood sugar checks. Confirm current availability, fees, and appointment requirements with the store before visiting.",
  },
  {
    question: "What are your store timings?",
    answer: "The current site listing shows daily hours of 7:00 AM to 11:00 PM. Please confirm the hours with the store before travelling.",
  },
  {
    question: "Can I return medicines?",
    answer: "The store's return terms need confirmation. Contact the store with your purchase details before returning an item and review the draft Return Policy page.",
  },
];

export function FAQ() {
  return (
    <section className="py-20 bg-[var(--color-background-alt)] border-t border-[var(--color-background-alt)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-secondary)] text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-[var(--color-primary)]" />
            <span>Help & Support</span>
          </div>
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-[var(--color-text-dark)] mb-3">
            Frequently Asked <span className="text-[var(--color-primary)]">Questions</span>
          </h2>
          <p className="text-base sm:text-lg text-[var(--color-text-dark)]/70">
            These details can change; confirm current information with the store.
          </p>
        </div>

        {/* Accordion Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-[var(--color-background-main)] p-6 md:p-10 rounded-3xl border border-[var(--color-background-alt)] shadow-sm"
        >
          <Accordion className="w-full space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={faq.question} 
                value={`item-${index}`}
                className="border border-[var(--color-background-alt)] rounded-2xl px-5 py-2 hover:border-[var(--color-secondary)] transition-colors bg-[var(--color-background-alt)]"
              >
                <AccordionTrigger className="text-left font-poppins font-semibold text-base sm:text-lg text-[var(--color-text-dark)] hover:text-[var(--color-primary)] transition-colors py-3">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-[var(--color-text-dark)]/80 text-sm sm:text-base leading-relaxed pt-1 pb-3">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}

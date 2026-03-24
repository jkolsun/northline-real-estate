"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface FAQ {
  q: string;
  a: string;
}

export default function FAQAccordion({ faqs }: { faqs: FAQ[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => {
        const isOpen = openIndex === i;
        return (
          <div
            key={i}
            className={`rounded-2xl border transition-all duration-300 cursor-pointer ${
              isOpen
                ? "bg-white border-accent/20 shadow-lg shadow-accent/5"
                : "bg-white border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200"
            }`}
            onClick={() => setOpenIndex(isOpen ? null : i)}
            role="button"
            tabIndex={0}
            aria-expanded={isOpen}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setOpenIndex(isOpen ? null : i);
              }
            }}
          >
            <div className="flex items-center justify-between gap-4 p-5 md:p-6">
              <h3 className={`font-heading text-[17px] font-semibold transition-colors duration-200 ${isOpen ? "text-primary-dark" : "text-gray-800"}`}>
                {faq.q}
              </h3>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                isOpen ? "bg-accent/10 rotate-180" : "bg-gray-50"
              }`}>
                <ChevronDown className={`w-4 h-4 transition-colors duration-200 ${isOpen ? "text-accent" : "text-gray-400"}`} />
              </div>
            </div>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-5 md:px-6 pb-5 md:pb-6">
                    <div className="h-px bg-gray-100 mb-4" />
                    <p className="text-fg-muted leading-relaxed text-[15px]">{faq.a}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

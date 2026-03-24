"use client";

import { useState } from "react";
import { MessageCircle, X, Send, Phone } from "lucide-react";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      {/* Popup Card */}
      <div
        className={`mb-3 w-[min(320px,calc(100vw-2rem))] bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 origin-bottom-right ${
          isOpen
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 translate-y-2 pointer-events-none"
        }`}
      >
        <div className="bg-primary-dark px-4 py-3.5 flex items-center justify-between">
          <div>
            <h4 className="font-heading font-semibold text-white text-sm">
              Northline Real Estate
            </h4>
            <p className="text-white/60 text-xs mt-0.5">
              We typically reply within hours
            </p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white/50 hover:text-white transition-colors duration-200 cursor-pointer"
            aria-label="Close chat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          <div className="bg-bg-alt rounded-xl p-3.5">
            <p className="text-sm text-fg leading-relaxed">
              Need to sell your house fast? We&apos;d love to help! Get your
              no-obligation cash offer.
            </p>
          </div>

          <div className="space-y-2.5">
            <a
              href="tel:+14847961144"
              className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary-dark transition-all duration-200 cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              Call (484) 796-1144
            </a>
            <a
              href="/get-offer"
              className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-accent text-white rounded-xl text-sm font-semibold hover:bg-accent-dark transition-all duration-200 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Get a Cash Offer
            </a>
          </div>
        </div>
      </div>

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="ml-auto flex w-13 h-13 sm:w-14 sm:h-14 bg-accent text-white rounded-full shadow-xl shadow-accent/25 hover:bg-accent-dark hover:scale-110 active:scale-95 transition-all duration-300 items-center justify-center cursor-pointer"
        aria-label="Contact us"
      >
        {isOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />}
      </button>
    </div>
  );
}

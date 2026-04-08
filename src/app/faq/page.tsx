import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import FAQAccordion from "@/components/FAQAccordion";
import ScrollReveal from "@/components/ui/ScrollReveal";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about selling your house to Northline Real Estate. Learn about our process, fees, timeline, and more.",
};

const generalFaqs = [
  { q: "What is Northline Real Estate?", a: "Northline Real Estate is a Pennsylvania-based home buying company. We purchase houses directly from homeowners for cash, allowing you to sell quickly without the hassle of the traditional real estate process." },
  { q: "How is this different from listing with a real estate agent?", a: "When you list with an agent, you typically wait months for a buyer, pay 5-6% in commissions, make repairs, and deal with showings. With us, you get a cash offer within 24 hours, pay zero fees or commissions, make no repairs, and close on your timeline." },
  { q: "Are you a real estate agent?", a: "No, we are not real estate agents. We are direct home buyers — we purchase properties with our own funds. This means no commissions, no fees, and a much faster process." },
  { q: "Is there any obligation when I request an offer?", a: "Absolutely not. Requesting an offer is completely free and comes with zero obligation. If you don't like our offer, simply walk away. No pressure." },
];

const processFaqs = [
  { q: "How long does the process take?", a: "From the time you contact us to closing, the entire process can take as little as 7 days. However, we're flexible — if you need more time, we'll work with your schedule." },
  { q: "Do I need to make repairs before selling?", a: "No. We buy houses in any condition — from pristine homes to properties that need major work. You don't need to fix, clean, or stage anything." },
  { q: "Will you still buy my house if it has liens or back taxes?", a: "In most cases, yes. We regularly purchase properties with liens, back taxes, code violations, and other issues. We'll work with you to find a solution." },
  { q: "How do you determine your offer price?", a: "We evaluate your property based on its location, condition, size, comparable sales in the area, and current market conditions. Our goal is to present you with the fairest possible offer." },
  { q: "Who pays the closing costs?", a: "We do. Northline Real Estate covers all closing costs. The offer we make is the amount you receive — no deductions." },
];

const financialFaqs = [
  { q: "Are there any fees or commissions?", a: "None. Zero. There are no agent commissions, no closing costs, no appraisal fees, and no hidden charges. What we offer is what you get." },
  { q: "How do I receive my payment?", a: "At closing, you can choose to receive your payment via check, wire transfer, or certified funds. The choice is yours." },
  { q: "Do I need to pay for an appraisal?", a: "No. We conduct our own property evaluation at no cost to you. You never pay for any part of our process." },
  { q: "What if I still owe money on my mortgage?", a: "That's fine. We work with your mortgage company to pay off the balance at closing. You receive the difference between our offer and your remaining mortgage balance." },
];

const situationFaqs = [
  { q: "Can you buy my house if I'm facing foreclosure?", a: "Yes, and time is of the essence. We specialize in helping homeowners avoid foreclosure. Contact us immediately so we can move quickly and potentially save your credit." },
  { q: "I inherited a property. Can you help?", a: "Absolutely. We regularly purchase inherited properties and can work with you through the probate process. We handle the complexity so you don't have to." },
  { q: "What if I'm going through a divorce?", a: "We can help. Selling the property quickly for cash can simplify the division of assets. We've helped many couples in this situation." },
  { q: "Do you buy rental properties with tenants?", a: "Yes, we buy properties with existing tenants. We handle the tenant situation professionally and work within the legal framework to ensure everyone is treated fairly." },
];

export default function FAQPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "FAQ", href: "/faq" }]} />
      {/* Hero */}
      <section className="pt-[80px] pb-0 bg-gradient-to-br from-primary-dark via-primary to-primary-light relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-10 pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/[0.06] rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/[0.04] rounded-full translate-y-1/3 -translate-x-1/4 blur-2xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 md:px-10 text-center py-10 md:py-16">
          <span className="inline-block text-sm font-bold uppercase tracking-[0.2em] text-accent-light mb-5 font-body">
            FAQ
          </span>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h1>
          <p className="text-white/70 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Everything you need to know about selling your house to Northline Real Estate.
          </p>
        </div>
      </section>

      {/* General */}
      <section className="py-10 md:py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader label="General" title="About" titleAccent="Northline" center />
          <div className="mt-10">
            <FAQAccordion faqs={generalFaqs} />
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-10 md:py-14 bg-bg-alt">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader label="The Process" title="How It" titleAccent="Works" center />
          <div className="mt-10">
            <FAQAccordion faqs={processFaqs} />
          </div>
        </div>
      </section>

      {/* Financial */}
      <section className="py-10 md:py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader label="Financials" title="Fees &" titleAccent="Payments" center />
          <div className="mt-10">
            <FAQAccordion faqs={financialFaqs} />
          </div>
        </div>
      </section>

      {/* Situations */}
      <section className="py-10 md:py-14 bg-bg-alt">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader label="Situations" title="Special" titleAccent="Circumstances" center />
          <div className="mt-10">
            <FAQAccordion faqs={situationFaqs} />
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-10 md:py-14 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 md:px-10 text-center">
          <ScrollReveal>
            <div className="bg-bg-alt rounded-3xl p-7 md:p-10 border border-primary/[0.06]">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-fg mb-4">
                Still Have <span className="text-gradient">Questions?</span>
              </h2>
              <p className="text-fg-muted text-lg leading-relaxed mb-6 max-w-lg mx-auto">
                We&apos;re here to help. Reach out to us anytime and we&apos;ll be happy to answer any questions you have.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-10 py-4 bg-gradient-to-r from-primary to-primary-light text-white rounded-xl font-bold text-lg shadow-xl shadow-primary/20 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-0.5 cursor-pointer"
                >
                  Contact Us <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/get-offer"
                  className="inline-flex items-center px-10 py-4 bg-gradient-to-r from-accent to-accent-light text-white rounded-xl font-bold text-lg shadow-xl shadow-accent/25 hover:shadow-2xl hover:shadow-accent/30 transition-all duration-300 transform hover:scale-105 hover:-translate-y-0.5 cursor-pointer"
                >
                  Get My Cash Offer
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

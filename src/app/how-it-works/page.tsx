import type { Metadata } from "next";
import Link from "next/link";
import { Phone, FileText, Handshake, Home, Search, CalendarCheck, CheckCircle, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "How It Works",
  description: "Learn how Northline Real Estate's 3-step process works. Contact us, get a cash offer, and close on your timeline. It's that simple.",
};

const detailedSteps = [
  {
    icon: Phone,
    title: "Step 1: Contact Us",
    desc: "Reach out to us by filling out our online form or calling us directly. Share some basic information about your property — the address, condition, and your situation. There's no commitment and everything is confidential.",
    details: [
      "Takes less than 2 minutes",
      "No obligation whatsoever",
      "All information kept confidential",
      "We respond within 24 hours",
    ],
  },
  {
    icon: Search,
    title: "Step 2: Property Evaluation",
    desc: "Our team will evaluate your property based on the information you provide, local market data, and comparable sales. We may schedule a quick visit to see the property in person — this helps us give you the most accurate offer possible.",
    details: [
      "We research comparable sales",
      "Quick and convenient property visit",
      "No pressure, no sales tactics",
      "We explain our evaluation process",
    ],
  },
  {
    icon: FileText,
    title: "Step 3: Receive Your Offer",
    desc: "We'll present you with a fair, all-cash offer. Take your time to review it — there's absolutely no pressure. Our offers are straightforward with no hidden fees, no commissions, and no closing costs for you.",
    details: [
      "Fair offer based on market value",
      "No agent commissions or fees",
      "We pay all closing costs",
      "No obligation to accept",
    ],
  },
  {
    icon: Handshake,
    title: "Step 4: Accept the Offer",
    desc: "If you're happy with the offer, simply sign the purchase agreement. We use a reputable local title company to handle all the paperwork and ensure everything is done properly and legally.",
    details: [
      "Simple, clear purchase agreement",
      "Local title company handles closing",
      "We walk you through every step",
      "You can have an attorney review",
    ],
  },
  {
    icon: CalendarCheck,
    title: "Step 5: Choose Your Closing Date",
    desc: "You pick the closing date that works best for you. Need to close in 7 days? We can do that. Need 60 days to arrange your move? That works too. Your timeline is our timeline.",
    details: [
      "Close in as little as 7 days",
      "Or take up to 60+ days",
      "Flexible to your needs",
      "We work around your schedule",
    ],
  },
  {
    icon: Home,
    title: "Step 6: Get Paid & Move On",
    desc: "On closing day, you receive your cash payment. Whether you choose a check, wire transfer, or certified funds — the money is yours. Walk away free and clear, ready for your next chapter.",
    details: [
      "Receive cash at closing",
      "Multiple payment options",
      "No deductions or surprises",
      "Move on with peace of mind",
    ],
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "How It Works", href: "/how-it-works" }]} />
      {/* Hero */}
      <section className="pt-[80px] relative overflow-hidden">
        <div className="relative bg-gradient-to-br from-primary-dark via-primary to-primary-dark py-14 md:py-20">
          <div className="absolute inset-0 line-pattern opacity-[0.03]" />
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/[0.06] rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary-light/[0.08] rounded-full translate-y-1/3 -translate-x-1/4 blur-3xl" />
          </div>
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 md:px-10 text-center">
            <ScrollReveal>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.08] border border-white/[0.1] text-accent-light text-sm font-semibold uppercase tracking-[0.15em] mb-6">
                Our Process
              </span>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
                How It <span className="text-gradient">Works</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-white/60 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
                Our simple 6-step process takes you from first contact to cash in hand. No stress, no surprises, no complications.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-12 md:py-20 bg-bg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
          <div className="relative">
            {/* Vertical connector line - desktop only */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent/20 via-accent/10 to-accent/20 -translate-x-1/2" />

            <div className="space-y-10 md:space-y-16">
              {detailedSteps.map((step, i) => {
                const isEven = i % 2 === 0;
                return (
                  <ScrollReveal key={step.title} delay={0.1}>
                    <div className="relative">
                      {/* Step number on the center line - desktop */}
                      <div className="hidden lg:flex absolute left-1/2 top-8 -translate-x-1/2 z-10 w-12 h-12 rounded-full bg-accent text-white items-center justify-center font-heading text-lg font-bold shadow-lg shadow-accent/30">
                        {i + 1}
                      </div>

                      <div className={`grid lg:grid-cols-2 gap-8 md:gap-12 items-center ${!isEven ? "lg:direction-rtl" : ""}`}>
                        {/* Content side */}
                        <div className={`${!isEven ? "lg:order-2 lg:pl-16" : "lg:pr-16"}`}>
                          {/* Mobile step number */}
                          <div className="flex items-center gap-4 mb-5 lg:hidden">
                            <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center font-heading text-base font-bold shadow-lg shadow-accent/20">
                              {i + 1}
                            </div>
                            <h2 className="font-heading text-2xl md:text-3xl font-bold text-fg">{step.title}</h2>
                          </div>
                          {/* Desktop title */}
                          <h2 className="hidden lg:block font-heading text-2xl md:text-3xl font-bold text-fg mb-4">{step.title}</h2>
                          <p className="text-fg-muted leading-relaxed mb-6 text-[16px]">{step.desc}</p>
                          <ul className="space-y-3">
                            {step.details.map((detail) => (
                              <li key={detail} className="flex items-start gap-3">
                                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-success/10 shrink-0 mt-0.5">
                                  <CheckCircle className="w-3.5 h-3.5 text-success" />
                                </span>
                                <span className="text-fg-muted text-sm">{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Icon side */}
                        <div className={`${!isEven ? "lg:order-1 lg:pr-16" : "lg:pl-16"}`}>
                          <div className="relative flex items-center justify-center py-6 md:py-8">
                            {/* Background glow */}
                            <div className="absolute w-40 h-40 md:w-48 md:h-48 rounded-full bg-gradient-to-br from-accent/[0.08] to-primary/[0.04] blur-2xl" />
                            {/* Outer ring */}
                            <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-accent/10 to-primary/5 flex items-center justify-center">
                              {/* Inner circle */}
                              <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 border border-accent/20 flex items-center justify-center shadow-lg">
                                <step.icon className="w-10 h-10 md:w-12 md:h-12 text-primary" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Ready to Start */}
      <section className="py-12 md:py-20 bg-bg-alt">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 md:px-10 text-center">
          <SectionHeader
            label="Get Started"
            title="Ready to Sell"
            titleAccent="Your House?"
            description="The first step is easy. Fill out our form or give us a call. There's absolutely no obligation."
            center
          />
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-10">
              <Link href="/get-offer"
                className="px-10 py-4 bg-accent text-white rounded-lg font-bold text-lg hover:bg-accent-light shadow-xl shadow-accent/30 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 cursor-pointer inline-flex items-center gap-2">
                Get My Cash Offer <ArrowRight className="w-5 h-5" />
              </Link>
              <a href="tel:+14847961144"
                className="flex items-center gap-3 px-10 py-4 bg-surface text-primary border-2 border-primary/10 rounded-lg font-bold text-lg hover:border-primary hover:bg-primary/5 transition-all duration-300 cursor-pointer">
                <Phone className="w-5 h-5" />
                Call (484) 796-1144
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { Shield, Clock, DollarSign, CheckCircle, Star } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import LeadForm from "@/components/LeadForm";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Get Your Cash Offer",
  description: "Get a free, no-obligation cash offer for your Pennsylvania home. No fees, no commissions, close on your timeline.",
};

const benefits = [
  { icon: DollarSign, text: "Zero fees or commissions" },
  { icon: Clock, text: "Close in as little as 7 days" },
  { icon: Shield, text: "No obligation to accept" },
  { icon: CheckCircle, text: "We buy in any condition" },
];

export default function GetOfferPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Get Your Cash Offer", href: "/get-offer" }]} />
      {/* Hero + Form */}
      <section className="pt-[80px] relative bg-gradient-to-br from-primary-dark via-primary to-primary-light overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-10 pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/[0.06] rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/[0.04] rounded-full translate-y-1/3 -translate-x-1/4 blur-2xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-10 md:py-16 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-14 items-start">
            {/* Left - Text */}
            <div className="text-center lg:text-left">
              <span className="inline-block text-sm font-bold uppercase tracking-[0.2em] text-accent-light mb-5 font-body">
                Free Cash Offer
              </span>
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Get Your <span className="text-gradient">Cash Offer</span> Today
              </h1>
              <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-6 max-w-xl mx-auto lg:mx-0">
                Fill out the form and we&apos;ll send you a fair, no-obligation cash offer for your Pennsylvania property within 24 hours.
              </p>

              {/* Benefits */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {benefits.map((benefit) => (
                  <div key={benefit.text} className="flex items-center gap-3 glass rounded-xl px-4 py-3 border border-white/[0.08]">
                    <div className="w-9 h-9 bg-accent/20 rounded-lg flex items-center justify-center shrink-0">
                      <benefit.icon className="w-4.5 h-4.5 text-accent-light" />
                    </div>
                    <span className="text-white/90 text-sm font-medium">{benefit.text}</span>
                  </div>
                ))}
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6">
                <div className="flex items-center gap-2.5 glass rounded-full px-5 py-2.5 border border-white/[0.08]">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-gold fill-gold" />
                    ))}
                  </div>
                  <span className="text-white/80 text-sm font-medium">5.0 Rated</span>
                </div>
                <div className="flex items-center gap-2.5 glass rounded-full px-5 py-2.5 border border-white/[0.08]">
                  <Shield className="w-4 h-4 text-accent-light" />
                  <span className="text-white/80 text-sm font-medium">100+ Homes Purchased</span>
                </div>
              </div>
            </div>

            {/* Right - Full Form */}
            <ScrollReveal direction="right">
              <div className="bg-white rounded-3xl p-7 md:p-10 shadow-2xl shadow-black/10">
                <div className="text-center mb-8">
                  <h2 className="font-heading text-2xl md:text-3xl font-bold text-fg mb-2">Property Information</h2>
                  <p className="text-fg-muted text-sm">Tell us about your property and we&apos;ll get you an offer fast.</p>
                </div>
                <LeadForm />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* What Happens After You Submit */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10">
          <ScrollReveal>
            <div className="text-center mb-8">
              <span className="inline-block text-sm font-bold uppercase tracking-[0.2em] text-accent mb-4 font-body">
                Our Process
              </span>
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-fg mb-5">
                What Happens After You <span className="text-gradient">Submit?</span>
              </h2>
              <p className="text-fg-muted text-lg max-w-2xl mx-auto leading-relaxed">
                Our team moves fast so you don&apos;t have to wait.
              </p>
            </div>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-5 md:gap-8">
            {[
              { step: "1", title: "We Review", desc: "Our team reviews your property details and researches comparable sales in your area." },
              { step: "2", title: "We Present", desc: "Within 24 hours, we'll contact you with a fair, no-obligation cash offer." },
              { step: "3", title: "You Decide", desc: "Accept the offer and choose your closing date, or walk away — no pressure either way." },
            ].map((item, i) => (
              <ScrollReveal key={item.step} delay={i * 0.15}>
                <div className="text-center glass rounded-2xl p-8 md:p-10 card-hover border border-primary/[0.06] relative">
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2">
                    <div className="w-10 h-10 bg-gradient-to-br from-accent to-accent-light text-white rounded-xl flex items-center justify-center font-bold text-lg shadow-lg shadow-accent/25">
                      {item.step}
                    </div>
                  </div>
                  <div className="pt-4">
                    <h3 className="font-heading text-xl md:text-2xl font-bold text-fg mb-3">{item.title}</h3>
                    <p className="text-fg-muted leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import {
  Phone, Star, Shield, Clock, DollarSign, Home, Users, CheckCircle,
  ArrowRight, Handshake, FileText, BadgeDollarSign, CalendarCheck,
  Quote, MapPin, Sparkles, TrendingUp, AlertTriangle, Key, Hammer, Building2,
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";
import FAQAccordion from "@/components/FAQAccordion";
import LeadForm from "@/components/LeadForm";

const trustBadges = [
  { icon: Shield, title: "No Fees or Commissions", desc: "Keep every penny of your offer", color: "bg-blue-50 text-primary" },
  { icon: Clock, title: "Close in 7-14 Days", desc: "Or on your schedule", color: "bg-sky-50 text-accent-dark" },
  { icon: DollarSign, title: "Fair Cash Offers", desc: "Based on current market value", color: "bg-slate-50 text-primary" },
  { icon: Home, title: "Any Condition", desc: "No repairs or cleaning needed", color: "bg-blue-50 text-primary-light" },
  { icon: Users, title: "Local PA Team", desc: "We know your neighborhood", color: "bg-violet-50 text-violet-600" },
];

const steps = [
  { icon: Phone, title: "Contact Us", desc: "Fill out the form or give us a call. Tell us about your property.", number: "1" },
  { icon: FileText, title: "Get Your Offer", desc: "We'll evaluate your property and present a fair, no-obligation cash offer within 24 hours.", number: "2" },
  { icon: Handshake, title: "Accept & Close", desc: "Choose your closing date. We handle all the paperwork and pay all closing costs.", number: "3" },
];

const testimonials = [
  { name: "Michael R.", location: "Philadelphia, PA", text: "Northline made selling my inherited property stress-free. They gave me a fair offer and closed in just 10 days. I couldn't believe how easy it was.", rating: 5 },
  { name: "Sarah T.", location: "Pittsburgh, PA", text: "I was behind on payments and facing foreclosure. Northline Real Estate came through with a cash offer that saved me. Professional and compassionate the entire time.", rating: 5 },
  { name: "David & Linda K.", location: "Allentown, PA", text: "We needed to relocate quickly for work. They bought our house as-is in two weeks. No repairs, no agents, no hassle. Highly recommend!", rating: 5 },
];

const situations = [
  { title: "Foreclosure", desc: "Avoid the damage to your credit. We can close fast and help you move on.", icon: AlertTriangle },
  { title: "Inherited Property", desc: "Dealing with probate? We simplify the process and buy as-is.", icon: Key },
  { title: "Divorce", desc: "Sell quickly and split the proceeds. We make a difficult time easier.", icon: Users },
  { title: "Relocating", desc: "Need to move fast for a job? We close on your timeline.", icon: MapPin },
  { title: "Repairs Needed", desc: "Don't spend money fixing up. We buy houses in any condition.", icon: Hammer },
  { title: "Vacant Property", desc: "Tired of maintaining a property you don't use? Get cash now.", icon: Building2 },
];

const faqs = [
  { q: "How does the process work?", a: "It's simple. Contact us with your property details, we'll evaluate it and present you with a fair cash offer within 24 hours. If you accept, we close on your timeline — typically within 7-14 days." },
  { q: "Do I need to make any repairs?", a: "Absolutely not. We buy houses in any condition — whether they need minor cosmetic work or major renovations. You don't need to clean, repair, or stage anything." },
  { q: "Are there any fees or commissions?", a: "None whatsoever. There are no agent commissions, no closing costs, and no hidden fees. The offer we make is exactly what you receive at closing." },
  { q: "How fast can you close?", a: "We can close in as little as 7 days. However, we work on your timeline. If you need 30 or 60 days, that works too. You choose the closing date." },
];

const northlineAdvantages = [
  "No agent commissions or fees",
  "Close in as little as 7 days",
  "No repairs or cleaning required",
  "No showings or open houses",
  "Guaranteed cash offer",
  "We pay all closing costs",
  "You choose the closing date",
];

const traditionalDisadvantages = [
  "5-6% agent commissions",
  "Average 60-90 days on market",
  "Repairs and staging expected",
  "Multiple showings and open houses",
  "Deals fall through from financing",
  "Buyer often asks for closing credits",
  "Closing date depends on buyer",
];

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0C2340 0%, #0F2D4A 40%, #14365A 100%)" }}>
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-white/[0.04] to-transparent" />
          <div className="absolute top-1/3 right-1/4 w-72 h-72 rounded-full bg-accent/[0.03] blur-3xl" />
          <div className="absolute bottom-20 left-10 w-36 h-36 rounded-full border border-white/[0.06]" />
          <div className="absolute top-0 left-0 w-full h-full line-pattern opacity-[0.03]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-10 pt-[80px]">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center py-10 md:py-16 lg:py-20">
            {/* Left Column */}
            <div className="text-center lg:text-left">
              <ScrollReveal direction="up">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/[0.1] mb-5">
                  <Sparkles className="w-3.5 h-3.5 text-accent-light" />
                  <span className="text-xs font-semibold uppercase tracking-[0.15em] text-accent-light">
                    Pennsylvania&apos;s Trusted Home Buyer
                  </span>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.1}>
                <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-white leading-[1.1] mb-5">
                  Sell Your House
                  <br />
                  Fast <span className="text-gradient">For Cash</span>
                </h1>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.2}>
                <p className="text-white/60 text-base md:text-lg leading-relaxed mb-6 max-w-md mx-auto lg:mx-0">
                  Get a fair, no-obligation cash offer for your Pennsylvania home.
                  No agents, no fees, no repairs. Close in as little as 7 days.
                </p>
              </ScrollReveal>

              {/* Trust + Stats Row */}
              <ScrollReveal direction="up" delay={0.3}>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-6">
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.06] border border-white/[0.08]">
                    <div className="flex -space-x-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 text-gold fill-gold" />
                      ))}
                    </div>
                    <span className="text-white/70 text-xs font-medium">5.0 Rated</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.06] border border-white/[0.08]">
                    <Shield className="w-3.5 h-3.5 text-accent-light" />
                    <span className="text-white/70 text-xs font-medium">BBB Accredited</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.06] border border-white/[0.08]">
                    <TrendingUp className="w-3.5 h-3.5 text-accent-light" />
                    <span className="text-white/70 text-xs font-medium">200+ Homes</span>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.4}>
                <a
                  href="tel:+14847961144"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-white/[0.08] border border-white/20 text-white font-bold text-base hover:bg-white/[0.14] transition-all duration-300"
                >
                  <Phone className="w-4 h-4" />
                  Call (484) 796-1144
                </a>
              </ScrollReveal>
            </div>

            {/* Right Column - Form Card */}
            <ScrollReveal direction="up" delay={0.2}>
              <div className="relative">
                <div className="absolute -inset-3 bg-accent/10 rounded-3xl blur-2xl opacity-40" />
                <div className="relative bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
                  <div className="text-center mb-5">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent/10 text-accent-dark text-xs font-bold uppercase tracking-wider mb-3">
                      <TrendingUp className="w-3 h-3" />
                      Free, No Obligation
                    </div>
                    <h2 className="font-heading text-xl sm:text-2xl font-bold text-gray-900 mb-1">
                      Get Your Cash Offer
                    </h2>
                    <p className="text-gray-500 text-sm">
                      We&apos;ll contact you within 24 hours.
                    </p>
                  </div>
                  <LeadForm compact />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="py-8 md:py-10 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 md:gap-8">
            {trustBadges.map((badge, i) => (
              <ScrollReveal key={badge.title} delay={i * 0.06}>
                <div className="flex flex-col items-center text-center group">
                  <div className={`w-12 h-12 md:w-14 md:h-14 ${badge.color} rounded-xl flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform duration-300`}>
                    <badge.icon className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <h4 className="text-xs md:text-sm font-bold text-gray-900 leading-snug">{badge.title}</h4>
                  <p className="text-gray-400 text-[11px] md:text-xs mt-1 leading-relaxed hidden sm:block">{badge.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader
            label="Testimonials"
            title="What Our Sellers"
            titleAccent="Say"
            description="Real stories from real homeowners who sold their properties to NorthLine Properties."
            center
          />

          <div className="grid md:grid-cols-3 gap-5 md:gap-6">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 0.12}>
                <div className="bg-white rounded-2xl p-6 md:p-7 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-500 h-full border-l-4 border-l-gold">
                  <Quote className="w-8 h-8 text-gold/20 mb-3 fill-gold/20" />
                  <div className="flex gap-0.5 mb-3">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} className="w-3.5 h-3.5 text-gold fill-gold" />
                    ))}
                  </div>
                  <p className="text-gray-600 leading-relaxed text-sm mb-5">&ldquo;{t.text}&rdquo;</p>
                  <div className="pt-4 border-t border-gray-50">
                    <p className="font-heading font-bold text-gray-900">{t.name}</p>
                    <p className="text-gray-400 text-xs mt-0.5">{t.location}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative py-12 md:py-20 bg-bg-warm overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-[0.4] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader
            label="Simple Process"
            title="How It"
            titleAccent="Works"
            description="Our three-step process gets you from contact to closing as fast as possible."
            center
          />

          <div className="relative">
            <div className="hidden md:block absolute top-[40px] left-[16.67%] right-[16.67%] h-[2px] bg-gradient-to-r from-accent/20 via-accent/40 to-accent/20" />
            <div className="grid md:grid-cols-3 gap-8 md:gap-6">
              {steps.map((step, i) => (
                <ScrollReveal key={step.title} delay={i * 0.12}>
                  <div className="flex flex-col items-center text-center group">
                    <div className="relative mb-5">
                      <div className="w-20 h-20 md:w-[84px] md:h-[84px] rounded-full bg-white shadow-md flex items-center justify-center group-hover:shadow-lg transition-shadow duration-300">
                        <step.icon className="w-8 h-8 text-primary" />
                      </div>
                      <div className="absolute -top-1.5 -right-1.5 w-7 h-7 bg-gradient-to-br from-accent to-accent-dark text-white rounded-full flex items-center justify-center font-bold text-xs shadow-md">
                        {step.number}
                      </div>
                    </div>
                    <h3 className="font-heading text-lg md:text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-500 leading-relaxed text-sm max-w-[280px]">{step.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <ScrollReveal delay={0.4}>
            <div className="text-center mt-8">
              <Link href="/how-it-works" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold text-sm rounded-xl hover:bg-primary-dark hover:gap-3 transition-all duration-300 shadow-md">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SITUATIONS WE HANDLE */}
      <section className="py-12 md:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader
            label="We Can Help"
            title="Situations We"
            titleAccent="Handle"
            description="No matter what you're going through, we've helped homeowners in similar situations across Pennsylvania."
            center
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {situations.map((situation, i) => (
              <ScrollReveal key={situation.title} delay={i * 0.08}>
                <div className="card-hover bg-white rounded-xl p-5 md:p-6 border border-gray-100 h-full group">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg flex items-center justify-center shrink-0 group-hover:from-primary/20 group-hover:to-accent/20 transition-all duration-300">
                      <situation.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-gray-900 mb-1">{situation.title}</h3>
                      <p className="text-gray-500 leading-relaxed text-sm">{situation.desc}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader
            label="Why Choose Us"
            title="Selling to Northline vs."
            titleAccent="Traditional"
            description="See how selling to Northline Real Estate compares to the traditional route."
            center
          />

          <ScrollReveal>
            <div className="grid md:grid-cols-2 gap-4 md:gap-6">
              {/* Northline Way */}
              <div className="relative rounded-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#0C2340] via-[#112F52] to-[#14365A]" />
                <div className="absolute top-0 right-0 w-36 h-36 bg-accent/[0.06] rounded-full -translate-y-1/2 translate-x-1/3 blur-xl" />
                <div className="absolute top-3 right-3">
                  <div className="px-2.5 py-1 rounded-full bg-accent/20 text-accent-light text-[10px] font-bold uppercase tracking-wider">
                    Recommended
                  </div>
                </div>
                <div className="relative p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-accent/20 flex items-center justify-center">
                      <BadgeDollarSign className="w-5 h-5 text-accent-light" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg md:text-xl font-bold text-white">Sell to Northline</h3>
                      <p className="text-white/40 text-xs">The smarter way to sell</p>
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {northlineAdvantages.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                          <CheckCircle className="w-3.5 h-3.5 text-accent-light" />
                        </div>
                        <span className="text-white/85 text-sm leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-5 border-t border-white/10">
                    <Link href="/get-offer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-primary-dark font-bold text-sm rounded-lg hover:bg-accent-light transition-colors duration-300 shadow-md">
                      Get Your Free Offer <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Traditional Way */}
              <div className="rounded-2xl bg-gray-50 border border-gray-200 p-6 md:p-8">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-gray-200/60 flex items-center justify-center">
                    <CalendarCheck className="w-5 h-5 text-gray-400" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg md:text-xl font-bold text-gray-900">List Traditionally</h3>
                    <p className="text-gray-400 text-xs">The old way of selling</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {traditionalDisadvantages.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-red-50 flex items-center justify-center shrink-0 mt-0.5">
                        <XIcon className="w-3 h-3 text-red-400" />
                      </div>
                      <span className="text-gray-500 text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 md:py-20 bg-surface">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader
            label="Common Questions"
            title="Frequently Asked"
            titleAccent="Questions"
            center
          />
          <FAQAccordion faqs={faqs} />
        </div>
      </section>
    </>
  );
}

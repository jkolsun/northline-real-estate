import type { Metadata } from "next";
import Link from "next/link";
import { Phone, MapPin, ArrowRight, CheckCircle, Clock, DollarSign, Shield, Home } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";
import FAQAccordion from "@/components/FAQAccordion";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "We Buy Houses in York, PA | Cash Home Buyers",
  description: "Sell your house fast in York, PA. NorthLine Properties offers fair cash offers with no fees, no commissions, and no repairs needed. Close in as little as 7 days.",
  keywords: ["sell my house fast York PA", "cash home buyers York", "we buy houses York PA", "sell house as-is York"],
  alternates: { canonical: "/service-areas/york" },
};

const faqs = [
  { q: "How fast can you buy my house in York?", a: "We can close on your York home in as little as 7 days. Whether you're in the city center, West York, or surrounding areas like Springettsbury and Spring Garden, we move quickly." },
  { q: "Do I need to make repairs before selling my York home?", a: "No repairs needed. We buy houses in any condition throughout York County. From older row homes to suburban properties, we purchase as-is." },
  { q: "Are there any fees when selling to NorthLine in York?", a: "None. Zero agent commissions, no closing costs, no hidden fees. Our cash offer is exactly what you receive." },
  { q: "What neighborhoods in York do you serve?", a: "We buy houses throughout all of York County including the city of York, West York, North York, Springettsbury, Spring Garden Township, Manchester Township, and all surrounding communities." },
  { q: "I'm behind on my mortgage in York. Can you still help?", a: "Absolutely. We regularly help York homeowners who are behind on payments or facing foreclosure. We can often close before the foreclosure process completes, helping protect your credit." },
];

const nearbyAreas = [
  { name: "Harrisburg", slug: "harrisburg" },
  { name: "Lancaster", slug: "lancaster" },
  { name: "Hanover", slug: "hanover" },
  { name: "Gettysburg", slug: "gettysburg" },
  { name: "Mechanicsburg", slug: "mechanicsburg" },
  { name: "Reading", slug: "reading" },
];

export default function YorkPage() {
  return (
    <>
      <BreadcrumbSchema items={[
        { name: "Service Areas", href: "/service-areas" },
        { name: "York", href: "/service-areas/york" },
      ]} />

      <section className="pt-[80px] pb-0 bg-gradient-to-br from-primary-dark via-primary to-primary-light relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-10 pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/[0.06] rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/[0.04] rounded-full translate-y-1/3 -translate-x-1/4 blur-2xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 md:px-10 text-center py-10 md:py-16">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.08] border border-white/[0.1] text-accent-light text-sm font-semibold uppercase tracking-[0.15em] mb-5">
              <MapPin className="w-4 h-4" /> York, PA
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              We Buy Houses in <span className="text-gradient">York, PA</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-white/70 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-8">
              York homeowners trust NorthLine Properties for fast, fair cash offers. No listing hassles, no repair costs, and no waiting months for a buyer.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/get-offer" className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent text-white rounded-xl font-bold text-base shadow-lg shadow-accent/25 hover:bg-accent-light transition-all duration-300">
                Get My Cash Offer <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="tel:+14847961144" className="inline-flex items-center gap-2 px-8 py-3.5 bg-white/[0.08] border border-white/20 text-white rounded-xl font-bold text-base hover:bg-white/[0.14] transition-all duration-300">
                <Phone className="w-4 h-4" /> Call (484) 796-1144
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader label="Why Sell to NorthLine" title="Cash Home Buyers in" titleAccent="York" description="York is known as the White Rose City and boasts a rich industrial heritage with neighborhoods full of character. We buy houses across all of York County." center />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            {[
              { icon: DollarSign, title: "Fair Cash Offers", desc: "Based on York County market data" },
              { icon: Clock, title: "Close in 7-14 Days", desc: "Or on your preferred schedule" },
              { icon: Shield, title: "No Fees or Commissions", desc: "Keep every penny of your offer" },
              { icon: Home, title: "Any Condition", desc: "No repairs or cleaning needed" },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow text-center h-full">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-fg mb-2">{item.title}</h3>
                  <p className="text-fg-muted text-sm">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-bg-alt">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-10">
          <ScrollReveal>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-fg mb-6 text-center">
              Selling Your Home in <span className="text-primary">York</span>
            </h2>
            <div className="prose prose-lg max-w-none text-fg-muted leading-relaxed space-y-4">
              <p>
                York, PA has a storied history dating back to the Revolutionary War and today is a vibrant community with a mix of historic homes, suburban developments, and rural properties. The city and surrounding townships like Springettsbury, Spring Garden, and Manchester offer a wide range of housing options.
              </p>
              <p>
                Whether your property is a classic York row home that needs work, a suburban ranch in West Manchester, or a country property outside the city limits, NorthLine Properties is ready to make you a fair cash offer. We know the York County market and price our offers based on real local data.
              </p>
              <p>
                Many York homeowners come to us when they need to sell quickly due to job relocations, financial difficulties, inherited properties, or simply wanting to avoid the months-long traditional listing process. We handle everything from paperwork to closing costs so you can move on stress-free.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader label="We Can Help" title="York Homeowners We've" titleAccent="Helped" center />
          <div className="grid sm:grid-cols-2 gap-4 mt-8">
            {[
              "Facing foreclosure on your York home",
              "Inherited a property in York County",
              "Going through a divorce and need a quick sale",
              "Relocating out of the York area for work",
              "Tired of managing rental properties in the city",
              "Home needs extensive repairs you can't afford",
              "Behind on property taxes or HOA dues",
              "Dealing with problem tenants or vacancies",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 p-4 rounded-xl bg-bg-alt">
                <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-fg-muted text-sm leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-bg-alt">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader label="FAQ" title="York Home Selling" titleAccent="Questions" center />
          <div className="mt-8"><FAQAccordion faqs={faqs} /></div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader label="Nearby Areas" title="We Also Buy Houses" titleAccent="Near York" center />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8">
            {nearbyAreas.map((area) => (
              <Link key={area.slug} href={`/service-areas/${area.slug}`} className="flex items-center gap-3 p-4 rounded-xl bg-bg-alt hover:bg-primary/5 border border-transparent hover:border-primary/10 transition-all duration-300 group">
                <MapPin className="w-4 h-4 text-accent shrink-0" />
                <span className="text-fg-muted group-hover:text-primary font-medium text-sm">{area.name}, PA</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-gradient-to-br from-primary-dark via-[#0a2540] to-primary relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-20 -right-20 w-[400px] h-[400px] rounded-full border border-white/[0.05]" />
        </div>
        <ScrollReveal>
          <div className="relative max-w-3xl mx-auto px-6 md:px-10 text-center">
            <h2 className="font-heading text-2xl md:text-4xl font-bold text-white mb-4">Ready to Sell Your York Home?</h2>
            <p className="text-white/50 text-lg mb-8 max-w-xl mx-auto">Get a fair, no-obligation cash offer today. No fees, no commissions, no hassle.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/get-offer" className="px-8 py-3.5 bg-accent text-white rounded-full font-bold shadow-lg shadow-accent/25 hover:bg-accent-light transition-all duration-300">Get My Cash Offer</Link>
              <a href="tel:+14847961144" className="flex items-center gap-2.5 px-8 py-3.5 bg-transparent text-white border border-white/30 rounded-full font-bold hover:bg-white/10 transition-all duration-300"><Phone className="w-4 h-4" /> Call Us Today</a>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Service",
        name: "We Buy Houses in York, PA",
        provider: { "@type": "RealEstateAgent", name: "NorthLine Properties", telephone: "(484) 796-1144", url: "https://www.northline-realestate.com" },
        areaServed: { "@type": "City", name: "York", containedInPlace: { "@type": "State", name: "Pennsylvania" } },
        description: "NorthLine Properties buys houses for cash in York, PA. No fees, no commissions, close in as little as 7 days.",
        url: "https://www.northline-realestate.com/service-areas/york",
      }) }} />
    </>
  );
}

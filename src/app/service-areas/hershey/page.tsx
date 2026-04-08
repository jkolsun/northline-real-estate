import type { Metadata } from "next";
import Link from "next/link";
import { Phone, MapPin, ArrowRight, CheckCircle, Clock, DollarSign, Shield, Home } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";
import FAQAccordion from "@/components/FAQAccordion";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "We Buy Houses in Hershey, PA | Cash Home Buyers",
  description: "Sell your house fast in Hershey, PA. NorthLine Properties offers fair cash offers with no fees, no commissions, and no repairs. Close in as little as 7 days.",
  keywords: ["sell my house fast Hershey PA", "cash home buyers Hershey", "we buy houses Hershey PA"],
  alternates: { canonical: "/service-areas/hershey" },
};

const faqs = [
  { q: "How fast can you buy my Hershey home?", a: "We can close in as little as 7 days. Whether your home is in Derry Township near Hersheypark or in the surrounding communities, we handle closings quickly." },
  { q: "Do I need to make repairs?", a: "No. We buy Hershey-area homes in any condition. Whether it's a well-maintained home or one that needs significant work, we purchase as-is." },
  { q: "Are there hidden fees?", a: "None whatsoever. No agent commissions, no closing costs, and no hidden charges. Our offer is exactly what you receive." },
  { q: "My Hershey property has high value. Will your offer be fair?", a: "Absolutely. Hershey is a premium market and our offers reflect that. We use current Derry Township comparable sales to ensure our cash offer is competitive and fair." },
  { q: "Can you buy my home if I still owe on the mortgage?", a: "Yes. We work with your lender to pay off the remaining balance at closing. You receive the difference between our offer and your mortgage balance." },
];

const nearbyAreas = [
  { name: "Harrisburg", slug: "harrisburg" },
  { name: "Lebanon", slug: "lebanon" },
  { name: "Mechanicsburg", slug: "mechanicsburg" },
  { name: "Camp Hill", slug: "camp-hill" },
  { name: "Carlisle", slug: "carlisle" },
  { name: "Lancaster", slug: "lancaster" },
];

export default function HersheyPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Service Areas", href: "/service-areas" }, { name: "Hershey", href: "/service-areas/hershey" }]} />

      <section className="pt-[80px] pb-0 bg-gradient-to-br from-primary-dark via-primary to-primary-light relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-10 pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none"><div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/[0.06] rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" /></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 md:px-10 text-center py-10 md:py-16">
          <ScrollReveal><div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.08] border border-white/[0.1] text-accent-light text-sm font-semibold uppercase tracking-[0.15em] mb-5"><MapPin className="w-4 h-4" /> Hershey, PA</div></ScrollReveal>
          <ScrollReveal delay={0.1}><h1 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">We Buy Houses in <span className="text-gradient">Hershey, PA</span></h1></ScrollReveal>
          <ScrollReveal delay={0.2}><p className="text-white/70 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-8">Sell your Hershey home fast for cash. No agents, no repairs, no fees. NorthLine Properties makes it simple.</p></ScrollReveal>
          <ScrollReveal delay={0.3}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/get-offer" className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent text-white rounded-xl font-bold shadow-lg shadow-accent/25 hover:bg-accent-light transition-all duration-300">Get My Cash Offer <ArrowRight className="w-4 h-4" /></Link>
              <a href="tel:+14847961144" className="inline-flex items-center gap-2 px-8 py-3.5 bg-white/[0.08] border border-white/20 text-white rounded-xl font-bold hover:bg-white/[0.14] transition-all duration-300"><Phone className="w-4 h-4" /> Call (484) 796-1144</a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader label="Why Sell to NorthLine" title="Cash Home Buyers in" titleAccent="Hershey" description="Hershey is known worldwide as 'The Sweetest Place on Earth' and features a premium real estate market. Our cash offers reflect Hershey's strong property values and desirable community." center />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            {[{ icon: DollarSign, title: "Fair Cash Offers", desc: "Reflecting Hershey's premium market" }, { icon: Clock, title: "Close in 7-14 Days", desc: "Or on your timeline" }, { icon: Shield, title: "No Fees", desc: "Zero commissions" }, { icon: Home, title: "Any Condition", desc: "No repairs needed" }].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow text-center h-full">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4"><item.icon className="w-6 h-6 text-primary" /></div>
                  <h3 className="font-heading text-lg font-bold text-fg mb-2">{item.title}</h3><p className="text-fg-muted text-sm">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-bg-alt">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-10">
          <ScrollReveal>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-fg mb-6 text-center">Selling Your Home in <span className="text-primary">Hershey</span></h2>
            <div className="prose prose-lg max-w-none text-fg-muted leading-relaxed space-y-4">
              <p>Hershey, located in Derry Township within Dauphin County, is one of Central Pennsylvania&apos;s most desirable communities. Famous for Hersheypark, the Hershey Medical Center, and its top-rated school district, Hershey properties command premium prices and attract strong buyer interest.</p>
              <p>Even in a strong market like Hershey, there are times when a traditional sale isn&apos;t the best option. If you need certainty, speed, or simply want to avoid the disruption of staging, showings, and buyer negotiations, NorthLine Properties provides a direct cash purchase alternative.</p>
              <p>We buy homes throughout Derry Township including the established neighborhoods near Hersheypark, the Hershey Country Club area, and newer developments. Our team understands the premium nature of Hershey real estate and ensures our offers are competitive and fair.</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader label="We Can Help" title="Hershey Homeowners We've" titleAccent="Helped" center />
          <div className="grid sm:grid-cols-2 gap-4 mt-8">
            {["Downsizing from a family home in Hershey", "Inherited a Derry Township property", "Relocating for medical center employment", "Going through a divorce", "Estate settlement for a loved one", "Home needs updates or repairs", "Want to avoid months of showings", "Need cash quickly for a new opportunity"].map((item) => (
              <div key={item} className="flex items-start gap-3 p-4 rounded-xl bg-bg-alt"><CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" /><span className="text-fg-muted text-sm leading-relaxed">{item}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-bg-alt">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader label="FAQ" title="Hershey Home Selling" titleAccent="Questions" center />
          <div className="mt-8"><FAQAccordion faqs={faqs} /></div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader label="Nearby Areas" title="We Also Buy Houses" titleAccent="Near Hershey" center />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8">
            {nearbyAreas.map((area) => (<Link key={area.slug} href={`/service-areas/${area.slug}`} className="flex items-center gap-3 p-4 rounded-xl bg-bg-alt hover:bg-primary/5 border border-transparent hover:border-primary/10 transition-all duration-300 group"><MapPin className="w-4 h-4 text-accent shrink-0" /><span className="text-fg-muted group-hover:text-primary font-medium text-sm">{area.name}, PA</span></Link>))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-gradient-to-br from-primary-dark via-[#0a2540] to-primary relative overflow-hidden">
        <ScrollReveal><div className="relative max-w-3xl mx-auto px-6 md:px-10 text-center">
          <h2 className="font-heading text-2xl md:text-4xl font-bold text-white mb-4">Ready to Sell Your Hershey Home?</h2>
          <p className="text-white/50 text-lg mb-8 max-w-xl mx-auto">Get a fair, no-obligation cash offer today.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/get-offer" className="px-8 py-3.5 bg-accent text-white rounded-full font-bold shadow-lg shadow-accent/25 hover:bg-accent-light transition-all duration-300">Get My Cash Offer</Link>
            <a href="tel:+14847961144" className="flex items-center gap-2.5 px-8 py-3.5 bg-transparent text-white border border-white/30 rounded-full font-bold hover:bg-white/10 transition-all duration-300"><Phone className="w-4 h-4" /> Call Us Today</a>
          </div>
        </div></ScrollReveal>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Service", name: "We Buy Houses in Hershey, PA", provider: { "@type": "RealEstateAgent", name: "NorthLine Properties", telephone: "(484) 796-1144", url: "https://www.northline-realestate.com" }, areaServed: { "@type": "City", name: "Hershey", containedInPlace: { "@type": "State", name: "Pennsylvania" } }, description: "NorthLine Properties buys houses for cash in Hershey, PA.", url: "https://www.northline-realestate.com/service-areas/hershey" }) }} />
    </>
  );
}

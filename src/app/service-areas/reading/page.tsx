import type { Metadata } from "next";
import Link from "next/link";
import { Phone, MapPin, ArrowRight, CheckCircle, Clock, DollarSign, Shield, Home } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";
import FAQAccordion from "@/components/FAQAccordion";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "We Buy Houses in Reading, PA | Cash Home Buyers",
  description: "Sell your house fast in Reading, PA. NorthLine Properties offers fair cash offers with no fees, no commissions, and no repairs. Close in as little as 7 days.",
  keywords: ["sell my house fast Reading PA", "cash home buyers Reading", "we buy houses Reading PA", "sell house as-is Reading"],
  alternates: { canonical: "/service-areas/reading" },
};

const faqs = [
  { q: "How fast can you buy my house in Reading?", a: "We can close in as little as 7 days on your Reading property. From downtown row homes to properties in Wyomissing or Shillington, we handle closings quickly and efficiently." },
  { q: "Do I need to fix up my Reading home before selling?", a: "Not at all. We buy properties in any condition across Berks County. Whether your home needs a new roof, has foundation issues, or simply looks dated — we buy as-is." },
  { q: "What types of properties do you buy in Reading?", a: "We purchase single-family homes, duplexes, multi-family properties, townhouses, and more throughout Reading and Berks County." },
  { q: "Will you buy my house in Reading if it has liens?", a: "In most cases, yes. We regularly purchase properties with tax liens, mechanic's liens, and other encumbrances. We work through these issues so you don't have to." },
  { q: "How is selling to NorthLine different from listing with an agent in Reading?", a: "When you sell to us, there are no commissions (saving you thousands), no repairs needed, no showings, and you can close in days instead of months. It's the fastest, simplest way to sell." },
];

const nearbyAreas = [
  { name: "Lancaster", slug: "lancaster" },
  { name: "Lebanon", slug: "lebanon" },
  { name: "Harrisburg", slug: "harrisburg" },
  { name: "York", slug: "york" },
  { name: "Hanover", slug: "hanover" },
  { name: "Hershey", slug: "hershey" },
];

export default function ReadingPage() {
  return (
    <>
      <BreadcrumbSchema items={[
        { name: "Service Areas", href: "/service-areas" },
        { name: "Reading", href: "/service-areas/reading" },
      ]} />

      <section className="pt-[80px] pb-0 bg-gradient-to-br from-primary-dark via-primary to-primary-light relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-10 pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/[0.06] rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 md:px-10 text-center py-10 md:py-16">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.08] border border-white/[0.1] text-accent-light text-sm font-semibold uppercase tracking-[0.15em] mb-5">
              <MapPin className="w-4 h-4" /> Reading, PA
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              We Buy Houses in <span className="text-gradient">Reading, PA</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-white/70 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-8">
              Reading homeowners sell to NorthLine Properties for cash. No agents, no repairs, no waiting. Get a fair offer and close fast.
            </p>
          </ScrollReveal>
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
          <SectionHeader label="Why Sell to NorthLine" title="Cash Home Buyers in" titleAccent="Reading" description="Reading's diverse neighborhoods and affordable housing stock make it a market we know well. From Centre Park to Alsace Manor, we buy houses across the entire Berks County region." center />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            {[
              { icon: DollarSign, title: "Fair Cash Offers", desc: "Based on Berks County market data" },
              { icon: Clock, title: "Close in 7-14 Days", desc: "Or on your preferred timeline" },
              { icon: Shield, title: "No Fees or Commissions", desc: "Keep every penny of your offer" },
              { icon: Home, title: "Any Condition", desc: "No repairs or cleaning needed" },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow text-center h-full">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4"><item.icon className="w-6 h-6 text-primary" /></div>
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
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-fg mb-6 text-center">Selling Your Home in <span className="text-primary">Reading</span></h2>
            <div className="prose prose-lg max-w-none text-fg-muted leading-relaxed space-y-4">
              <p>Reading, the county seat of Berks County, is a city with deep roots in American industry and a housing market that offers tremendous value. The city features everything from classic brick row homes in established neighborhoods to newer suburban developments in Wyomissing, Sinking Spring, and Shillington.</p>
              <p>Many Reading homeowners face situations where a quick sale makes the most sense — whether due to job changes, family circumstances, financial challenges, or simply wanting to avoid the traditional real estate process. NorthLine Properties provides a fast, fair alternative by purchasing homes directly for cash.</p>
              <p>We serve all of Reading and Berks County, including zip codes 19601 through 19612 and all surrounding communities. Our local market knowledge ensures you receive a competitive offer that reflects the true value of your property.</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader label="We Can Help" title="Reading Homeowners We've" titleAccent="Helped" center />
          <div className="grid sm:grid-cols-2 gap-4 mt-8">
            {["Facing foreclosure on your Reading home", "Inherited a property in Berks County", "Going through a divorce", "Relocating out of the Reading area", "Tired of being a landlord", "Home needs major repairs", "Behind on property taxes", "Dealing with code violations"].map((item) => (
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
          <SectionHeader label="FAQ" title="Reading Home Selling" titleAccent="Questions" center />
          <div className="mt-8"><FAQAccordion faqs={faqs} /></div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader label="Nearby Areas" title="We Also Buy Houses" titleAccent="Near Reading" center />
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
        <ScrollReveal>
          <div className="relative max-w-3xl mx-auto px-6 md:px-10 text-center">
            <h2 className="font-heading text-2xl md:text-4xl font-bold text-white mb-4">Ready to Sell Your Reading Home?</h2>
            <p className="text-white/50 text-lg mb-8 max-w-xl mx-auto">Get a fair, no-obligation cash offer today.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/get-offer" className="px-8 py-3.5 bg-accent text-white rounded-full font-bold shadow-lg shadow-accent/25 hover:bg-accent-light transition-all duration-300">Get My Cash Offer</Link>
              <a href="tel:+14847961144" className="flex items-center gap-2.5 px-8 py-3.5 bg-transparent text-white border border-white/30 rounded-full font-bold hover:bg-white/10 transition-all duration-300"><Phone className="w-4 h-4" /> Call Us Today</a>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Service",
        name: "We Buy Houses in Reading, PA",
        provider: { "@type": "RealEstateAgent", name: "NorthLine Properties", telephone: "(484) 796-1144", url: "https://www.northline-realestate.com" },
        areaServed: { "@type": "City", name: "Reading", containedInPlace: { "@type": "State", name: "Pennsylvania" } },
        description: "NorthLine Properties buys houses for cash in Reading, PA. No fees, no commissions, close in as little as 7 days.",
        url: "https://www.northline-realestate.com/service-areas/reading",
      }) }} />
    </>
  );
}

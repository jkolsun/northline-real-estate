import type { Metadata } from "next";
import Link from "next/link";
import { Phone, MapPin, ArrowRight, CheckCircle, Clock, DollarSign, Shield, Home } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";
import FAQAccordion from "@/components/FAQAccordion";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "We Buy Houses in Harrisburg, PA | Cash Home Buyers",
  description: "Sell your house fast in Harrisburg, PA. NorthLine Properties offers fair cash offers with no fees, no commissions, and no repairs needed. Close in as little as 7 days.",
  keywords: ["sell my house fast Harrisburg PA", "cash home buyers Harrisburg", "we buy houses Harrisburg PA", "sell house as-is Harrisburg"],
  alternates: { canonical: "/service-areas/harrisburg" },
};

const faqs = [
  { q: "How fast can you buy my house in Harrisburg?", a: "We can close on your Harrisburg home in as little as 7 days. Whether you're in Midtown, Uptown, or the suburbs around Paxtang and Penbrook, we move fast to get you cash." },
  { q: "Do I need to make repairs before selling my Harrisburg home?", a: "Not at all. We buy houses in any condition throughout Harrisburg and Dauphin County. Whether your home needs minor cosmetic work or major renovations, we'll make you a fair cash offer as-is." },
  { q: "Are there any fees when selling to NorthLine in Harrisburg?", a: "Zero fees. No agent commissions, no closing costs, no hidden charges. The cash offer we present is exactly what you receive at closing." },
  { q: "What types of properties do you buy in Harrisburg?", a: "We purchase all types of residential properties in Harrisburg — single-family homes, duplexes, townhouses, and multi-family properties. Any condition, any situation." },
  { q: "How do you determine the offer price for my Harrisburg home?", a: "We analyze recent comparable sales in your Harrisburg neighborhood, assess the property's condition, and factor in current market trends to present the fairest possible cash offer." },
];

const nearbyAreas = [
  { name: "Mechanicsburg", slug: "mechanicsburg" },
  { name: "Camp Hill", slug: "camp-hill" },
  { name: "Hershey", slug: "hershey" },
  { name: "Carlisle", slug: "carlisle" },
  { name: "Lebanon", slug: "lebanon" },
  { name: "York", slug: "york" },
];

export default function HarrisburgPage() {
  return (
    <>
      <BreadcrumbSchema items={[
        { name: "Service Areas", href: "/service-areas" },
        { name: "Harrisburg", href: "/service-areas/harrisburg" },
      ]} />

      {/* Hero */}
      <section className="pt-[80px] pb-0 bg-gradient-to-br from-primary-dark via-primary to-primary-light relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-10 pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/[0.06] rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/[0.04] rounded-full translate-y-1/3 -translate-x-1/4 blur-2xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 md:px-10 text-center py-10 md:py-16">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.08] border border-white/[0.1] text-accent-light text-sm font-semibold uppercase tracking-[0.15em] mb-5">
              <MapPin className="w-4 h-4" />
              Harrisburg, PA
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              We Buy Houses in <span className="text-gradient">Harrisburg, PA</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-white/70 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-8">
              Sell your Harrisburg home fast for cash. No agents, no fees, no repairs. Get a fair offer and close on your timeline.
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

      {/* Benefits */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader
            label="Why Sell to NorthLine"
            title="Cash Home Buyers in"
            titleAccent="Harrisburg"
            description="As Pennsylvania's capital city, Harrisburg has a diverse real estate market. Whether your property is in Downtown, Midtown, Allison Hill, or the surrounding suburbs, we buy houses in any condition."
            center
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            {[
              { icon: DollarSign, title: "Fair Cash Offers", desc: "Based on Harrisburg market comps" },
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

      {/* About Harrisburg */}
      <section className="py-12 md:py-20 bg-bg-alt">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-10">
          <ScrollReveal>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-fg mb-6 text-center">
              Selling Your Home in <span className="text-primary">Harrisburg</span>
            </h2>
            <div className="prose prose-lg max-w-none text-fg-muted leading-relaxed space-y-4">
              <p>
                Harrisburg, the capital of Pennsylvania, sits along the Susquehanna River and serves as the economic and cultural hub of Central PA. With neighborhoods ranging from the historic brownstones of Midtown to the residential streets of Colonial Park, the city offers diverse housing stock at varying price points.
              </p>
              <p>
                If you own a home in Harrisburg and need to sell quickly, NorthLine Properties can help. We understand the local market inside and out, from the revitalizing Downtown corridor to established neighborhoods like Penbrook and Paxtang. Whether you are dealing with an inherited property, facing foreclosure, going through a divorce, or simply want to skip the traditional listing process, our team provides a straightforward path to selling your home.
              </p>
              <p>
                We buy houses in every Harrisburg zip code including 17101, 17102, 17103, 17104, 17109, 17110, and 17111. No matter the condition of your property, we will present a fair, all-cash offer and close on your schedule.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Situations */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader
            label="We Can Help"
            title="Harrisburg Homeowners We've"
            titleAccent="Helped"
            center
          />
          <div className="grid sm:grid-cols-2 gap-4 mt-8">
            {[
              "Facing foreclosure on your Harrisburg home",
              "Inherited a property in Dauphin County",
              "Going through a divorce and need to sell",
              "Relocating out of the Harrisburg area",
              "Tired of being a landlord in the city",
              "Home needs major repairs you can't afford",
              "Behind on property taxes or mortgage payments",
              "Dealing with code violations from the city",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 p-4 rounded-xl bg-bg-alt">
                <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-fg-muted text-sm leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 md:py-20 bg-bg-alt">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader
            label="FAQ"
            title="Harrisburg Home Selling"
            titleAccent="Questions"
            center
          />
          <div className="mt-8">
            <FAQAccordion faqs={faqs} />
          </div>
        </div>
      </section>

      {/* Nearby Areas */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader label="Nearby Areas" title="We Also Buy Houses" titleAccent="Near Harrisburg" center />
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

      {/* CTA */}
      <section className="py-14 md:py-20 bg-gradient-to-br from-primary-dark via-[#0a2540] to-primary relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-20 -right-20 w-[400px] h-[400px] rounded-full border border-white/[0.05]" />
        </div>
        <ScrollReveal>
          <div className="relative max-w-3xl mx-auto px-6 md:px-10 text-center">
            <h2 className="font-heading text-2xl md:text-4xl font-bold text-white mb-4">
              Ready to Sell Your Harrisburg Home?
            </h2>
            <p className="text-white/50 text-lg mb-8 max-w-xl mx-auto">
              Get a fair, no-obligation cash offer today. No fees, no commissions, no hassle.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/get-offer" className="px-8 py-3.5 bg-accent text-white rounded-full font-bold text-base shadow-lg shadow-accent/25 hover:bg-accent-light transition-all duration-300">
                Get My Cash Offer
              </Link>
              <a href="tel:+14847961144" className="flex items-center gap-2.5 px-8 py-3.5 bg-transparent text-white border border-white/30 rounded-full font-bold text-base hover:bg-white/10 transition-all duration-300">
                <Phone className="w-4 h-4" /> Call Us Today
              </a>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "We Buy Houses in Harrisburg, PA",
            provider: {
              "@type": "RealEstateAgent",
              name: "NorthLine Properties",
              telephone: "(484) 796-1144",
              url: "https://www.northline-realestate.com",
            },
            areaServed: {
              "@type": "City",
              name: "Harrisburg",
              containedInPlace: { "@type": "State", name: "Pennsylvania" },
            },
            description: "NorthLine Properties buys houses for cash in Harrisburg, PA. No fees, no commissions, close in as little as 7 days.",
            url: "https://www.northline-realestate.com/service-areas/harrisburg",
          }),
        }}
      />
    </>
  );
}

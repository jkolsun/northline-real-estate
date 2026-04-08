import type { Metadata } from "next";
import Link from "next/link";
import { Phone, MapPin, ArrowRight, CheckCircle, Clock, DollarSign, Shield, Home } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";
import FAQAccordion from "@/components/FAQAccordion";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "We Buy Houses in Mechanicsburg, PA | Cash Home Buyers",
  description: "Sell your house fast in Mechanicsburg, PA. NorthLine Properties offers fair cash offers with no fees, no commissions, and no repairs. Close in as little as 7 days.",
  keywords: ["sell my house fast Mechanicsburg PA", "cash home buyers Mechanicsburg", "we buy houses Mechanicsburg PA"],
  alternates: { canonical: "/service-areas/mechanicsburg" },
};

const faqs = [
  { q: "How fast can you buy my Mechanicsburg home?", a: "We can close in as little as 7 days. Whether your home is in the borough or Upper Allen Township, we handle the process quickly and professionally." },
  { q: "Do I need to repair my Mechanicsburg home before selling?", a: "No. We buy houses in any condition. Whether it's a well-maintained colonial or a fixer-upper, we'll make a fair cash offer as-is." },
  { q: "Are there any fees or commissions?", a: "None. We pay all closing costs. There are no agent commissions or hidden fees when you sell to NorthLine." },
  { q: "What Mechanicsburg neighborhoods do you buy in?", a: "All of them. We buy throughout Mechanicsburg borough, Upper Allen Township, Lower Allen Township, and all surrounding Cumberland County communities." },
  { q: "How do you price your offers in Mechanicsburg?", a: "We analyze recent comparable sales in your specific Mechanicsburg neighborhood, assess the property condition, and consider current market conditions to provide a fair offer." },
];

const nearbyAreas = [
  { name: "Camp Hill", slug: "camp-hill" },
  { name: "Harrisburg", slug: "harrisburg" },
  { name: "Carlisle", slug: "carlisle" },
  { name: "Hershey", slug: "hershey" },
  { name: "Lebanon", slug: "lebanon" },
  { name: "York", slug: "york" },
];

export default function MechanicsburgPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Service Areas", href: "/service-areas" }, { name: "Mechanicsburg", href: "/service-areas/mechanicsburg" }]} />

      <section className="pt-[80px] pb-0 bg-gradient-to-br from-primary-dark via-primary to-primary-light relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-10 pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none"><div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/[0.06] rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" /></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 md:px-10 text-center py-10 md:py-16">
          <ScrollReveal><div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.08] border border-white/[0.1] text-accent-light text-sm font-semibold uppercase tracking-[0.15em] mb-5"><MapPin className="w-4 h-4" /> Mechanicsburg, PA</div></ScrollReveal>
          <ScrollReveal delay={0.1}><h1 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">We Buy Houses in <span className="text-gradient">Mechanicsburg, PA</span></h1></ScrollReveal>
          <ScrollReveal delay={0.2}><p className="text-white/70 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-8">Mechanicsburg homeowners sell to NorthLine for fast cash. No agents, no repairs, no hassle. Get your fair offer today.</p></ScrollReveal>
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
          <SectionHeader label="Why Sell to NorthLine" title="Cash Home Buyers in" titleAccent="Mechanicsburg" description="Mechanicsburg is one of Cumberland County's most desirable communities. Whether you own a home in the charming downtown area or the surrounding townships, we provide competitive cash offers." center />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            {[{ icon: DollarSign, title: "Fair Cash Offers", desc: "Based on Mechanicsburg comps" }, { icon: Clock, title: "Close in 7-14 Days", desc: "Or on your timeline" }, { icon: Shield, title: "No Fees", desc: "Zero commissions or costs" }, { icon: Home, title: "Any Condition", desc: "No repairs needed" }].map((item, i) => (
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
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-fg mb-6 text-center">Selling Your Home in <span className="text-primary">Mechanicsburg</span></h2>
            <div className="prose prose-lg max-w-none text-fg-muted leading-relaxed space-y-4">
              <p>Mechanicsburg is a sought-after community in Cumberland County known for its excellent schools, walkable downtown, and convenient access to Harrisburg and the greater Central PA region. The borough and surrounding townships feature a mix of charming older homes, mid-century ranchers, and newer construction.</p>
              <p>If you need to sell your Mechanicsburg home and want to skip the traditional real estate process, NorthLine Properties is your solution. We buy homes directly for cash, meaning no open houses, no staging, no buyer contingencies, and no waiting for financing approval.</p>
              <p>We have purchased homes throughout Mechanicsburg, Upper Allen, Lower Allen, and Silver Spring Township. Our offers are based on real local market data, ensuring you receive a fair price for your property.</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader label="We Can Help" title="Mechanicsburg Homeowners We've" titleAccent="Helped" center />
          <div className="grid sm:grid-cols-2 gap-4 mt-8">
            {["Facing foreclosure in Cumberland County", "Inherited a Mechanicsburg property", "Divorcing and need to sell the family home", "Relocating out of the area", "Tired of managing a rental", "Home needs expensive updates", "Behind on mortgage payments", "Downsizing to a smaller home"].map((item) => (
              <div key={item} className="flex items-start gap-3 p-4 rounded-xl bg-bg-alt"><CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" /><span className="text-fg-muted text-sm leading-relaxed">{item}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-bg-alt">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader label="FAQ" title="Mechanicsburg Home Selling" titleAccent="Questions" center />
          <div className="mt-8"><FAQAccordion faqs={faqs} /></div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader label="Nearby Areas" title="We Also Buy Houses" titleAccent="Near Mechanicsburg" center />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8">
            {nearbyAreas.map((area) => (<Link key={area.slug} href={`/service-areas/${area.slug}`} className="flex items-center gap-3 p-4 rounded-xl bg-bg-alt hover:bg-primary/5 border border-transparent hover:border-primary/10 transition-all duration-300 group"><MapPin className="w-4 h-4 text-accent shrink-0" /><span className="text-fg-muted group-hover:text-primary font-medium text-sm">{area.name}, PA</span></Link>))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-gradient-to-br from-primary-dark via-[#0a2540] to-primary relative overflow-hidden">
        <ScrollReveal><div className="relative max-w-3xl mx-auto px-6 md:px-10 text-center">
          <h2 className="font-heading text-2xl md:text-4xl font-bold text-white mb-4">Ready to Sell Your Mechanicsburg Home?</h2>
          <p className="text-white/50 text-lg mb-8 max-w-xl mx-auto">Get a fair, no-obligation cash offer today.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/get-offer" className="px-8 py-3.5 bg-accent text-white rounded-full font-bold shadow-lg shadow-accent/25 hover:bg-accent-light transition-all duration-300">Get My Cash Offer</Link>
            <a href="tel:+14847961144" className="flex items-center gap-2.5 px-8 py-3.5 bg-transparent text-white border border-white/30 rounded-full font-bold hover:bg-white/10 transition-all duration-300"><Phone className="w-4 h-4" /> Call Us Today</a>
          </div>
        </div></ScrollReveal>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Service", name: "We Buy Houses in Mechanicsburg, PA", provider: { "@type": "RealEstateAgent", name: "NorthLine Properties", telephone: "(484) 796-1144", url: "https://www.northline-realestate.com" }, areaServed: { "@type": "City", name: "Mechanicsburg", containedInPlace: { "@type": "State", name: "Pennsylvania" } }, description: "NorthLine Properties buys houses for cash in Mechanicsburg, PA.", url: "https://www.northline-realestate.com/service-areas/mechanicsburg" }) }} />
    </>
  );
}

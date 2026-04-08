import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Service Areas",
  description: "NorthLine Properties buys houses across Central Pennsylvania — Dauphin, Cumberland, Northumberland, Berks, and Schuylkill County.",
};

const regions = [
  {
    name: "Dauphin County",
    cities: ["Harrisburg", "Hershey", "Hummelstown", "Middletown", "Steelton", "Millersburg", "Lykens", "Halifax", "Elizabethville", "Gratz"],
  },
  {
    name: "Cumberland County",
    cities: ["Carlisle", "Mechanicsburg", "Camp Hill", "New Cumberland", "Shippensburg", "Lemoyne", "Enola", "Wormleysburg", "Newville", "Boiling Springs"],
  },
  {
    name: "Northumberland County",
    cities: ["Sunbury", "Shamokin", "Mount Carmel", "Northumberland", "Milton", "Kulpmont", "Coal Township", "Trevorton", "Herndon", "Riverside"],
  },
  {
    name: "Berks County",
    cities: ["Reading", "Wyomissing", "Sinking Spring", "Shillington", "Kutztown", "Hamburg", "Birdsboro", "Fleetwood", "Leesport", "Robesonia"],
  },
  {
    name: "Schuylkill County",
    cities: ["Pottsville", "Tamaqua", "Shenandoah", "Minersville", "Ashland", "Orwigsburg", "Pine Grove", "Frackville", "Mahanoy City", "Tremont"],
  },
];

export default function ServiceAreasPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Service Areas", href: "/service-areas" }]} />
      {/* Hero */}
      <section className="pt-[80px] pb-0 bg-gradient-to-br from-primary-dark via-primary to-primary-light relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-10 pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/[0.06] rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/[0.04] rounded-full translate-y-1/3 -translate-x-1/4 blur-2xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 md:px-10 text-center py-10 md:py-16">
          <span className="inline-block text-sm font-bold uppercase tracking-[0.2em] text-accent-light mb-5 font-body">
            Where We Buy
          </span>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Service <span className="text-gradient">Areas</span>
          </h1>
          <p className="text-white/70 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            We buy houses across Central Pennsylvania. If your property is in one of our service counties, we want to hear from you.
          </p>
        </div>
      </section>

      {/* Regions */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
          <SectionHeader
            label="Coverage"
            title="We Buy Houses Across"
            titleAccent="Central PA"
            description="Our team actively buys properties in these five counties. Under $300k? Let's talk."
            center
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-6">
            {regions.map((region, i) => (
              <ScrollReveal key={region.name} delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-7 md:p-9 border border-primary/[0.08] shadow-sm hover:shadow-md transition-shadow h-full">
                  <div className="flex items-center gap-4 mb-7">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-light rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                      <MapPin className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-heading text-xl md:text-2xl font-bold text-fg">{region.name}</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                    {region.cities.map((city) => {
                      const slug = city.toLowerCase().replace(/\s+/g, "-");
                      const hasCityPage = ["harrisburg","york","lancaster","reading","lebanon","mechanicsburg","camp-hill","carlisle","hershey","gettysburg","chambersburg","hanover"].includes(slug);
                      return hasCityPage ? (
                        <Link key={city} href={`/service-areas/${slug}`} className="flex items-center gap-2.5 text-sm text-fg-muted group">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full shrink-0 group-hover:scale-150 transition-transform duration-300" />
                          <span className="group-hover:text-primary font-medium transition-colors duration-300">{city}</span>
                        </Link>
                      ) : (
                        <div key={city} className="flex items-center gap-2.5 text-sm text-fg-muted group">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full shrink-0 group-hover:scale-150 transition-transform duration-300" />
                          <span className="group-hover:text-fg transition-colors duration-300">{city}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Don't See Your City? */}
      <section className="py-10 md:py-16 bg-bg-alt">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 md:px-10 text-center">
          <ScrollReveal>
            <div className="bg-white rounded-3xl p-7 md:p-10 border border-primary/[0.06] shadow-xl shadow-primary/[0.04]">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/20">
                <MapPin className="w-7 h-7 text-white" />
              </div>
              <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-fg mb-4">
                Don&apos;t See Your City?
              </h2>
              <p className="text-fg-muted leading-relaxed mb-8 max-w-lg mx-auto text-lg">
                We serve all of Central Pennsylvania. Even if your city isn&apos;t listed above, contact us and we&apos;ll be happy to discuss your property.
              </p>
              <a
                href="tel:+14847961144"
                className="inline-flex items-center gap-2 px-10 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-xl font-bold text-lg shadow-xl shadow-primary/25 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 cursor-pointer"
              >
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

import type { Metadata } from "next";
import Image from "next/image";
import { Users, CheckCircle } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "About Us",
  description: "Meet the NorthLine Properties team — licensed Pennsylvania real estate specialists helping homeowners sell fast for fair cash offers.",
};

const stats = [
  { value: "100+", label: "Homes Purchased" },
  { value: "7", label: "Days Average Close" },
  { value: "5.0", label: "Star Rating" },
  { value: "PA", label: "Statewide Coverage" },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "About Us", href: "/about" }]} />
      {/* Hero */}
      <section className="pt-[80px] relative overflow-hidden">
        <div className="relative bg-gradient-to-br from-primary-dark via-primary to-primary-dark py-12 md:py-16">
          <div className="absolute inset-0 dot-pattern opacity-[0.03]" />
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/[0.06] rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
          </div>
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 md:px-10 text-center">
            <ScrollReveal>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.08] border border-white/[0.1] text-accent-light text-sm font-semibold uppercase tracking-[0.15em] mb-5">
                <Users className="w-4 h-4" />
                About Us
              </span>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
                Who We <span className="text-gradient">Are</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-white/60 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
                NorthLine Properties is a Pennsylvania-based real estate company dedicated to helping homeowners sell their properties quickly, fairly, and without hassle.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative -mt-1">
        <div className="bg-gradient-to-b from-primary-dark to-bg py-8 md:py-12">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10">
            <div className="glass-dark rounded-2xl p-6 md:p-10">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                  <ScrollReveal key={stat.label} delay={i * 0.1}>
                    <div className={`text-center ${i < stats.length - 1 ? "lg:border-r lg:border-white/10" : ""}`}>
                      <div className="font-heading text-3xl md:text-4xl font-bold text-white mb-1">
                        {stat.value}
                      </div>
                      <div className="text-white/50 text-sm font-medium uppercase tracking-wider">
                        {stat.label}
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Team + Our Story */}
      <section className="py-12 md:py-16 bg-bg">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10">
          {/* Team Photos */}
          <ScrollReveal>
            <div className="text-center mb-10">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold uppercase tracking-[0.12em] mb-4">
                Our Team
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-fg leading-tight">
                Meet the <span className="text-primary">Team</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 gap-8 max-w-xl mx-auto mb-12">
            <ScrollReveal delay={0}>
              <div className="text-center">
                <div className="relative w-44 h-44 mx-auto rounded-2xl overflow-hidden shadow-xl mb-4 ring-4 ring-accent/20">
                  <Image
                    src="/headshot-1.jpeg"
                    alt="Matt Stitzel — Co-Founder of NorthLine Properties"
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="font-heading text-lg font-bold text-fg">Matt Stitzel</h3>
                <p className="text-accent text-sm font-semibold">Co-Founder & Real Estate Specialist</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <div className="text-center">
                <div className="relative w-44 h-44 mx-auto rounded-2xl overflow-hidden shadow-xl mb-4 ring-4 ring-accent/20">
                  <Image
                    src="/headshot-2.jpeg"
                    alt="Nathan McKnight — Co-Founder of NorthLine Properties"
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="font-heading text-lg font-bold text-fg">Nathan McKnight</h3>
                <p className="text-accent text-sm font-semibold">Co-Founder & Real Estate Specialist</p>
              </div>
            </ScrollReveal>
          </div>

          {/* Story Text */}
          <ScrollReveal>
            <div className="max-w-3xl mx-auto space-y-5 text-fg-muted leading-relaxed text-base">
              <p>
                We are local and active in the market. With over 50 residential properties in our own portfolio, we know the struggles homeowners deal with when trying to sell their home. We have done over 100 transactions in the last two years. We credit this success to our knowledge of the local markets.
              </p>
              <p>
                We are a small firm which allows us to be intimately involved in every transaction, every step of the way. Whether you&apos;re facing foreclosure, dealing with an inherited property, going through a divorce, or simply want to sell fast — NorthLine Properties is here to help.
              </p>
              <p>
                As licensed Pennsylvania real estate agents, the NorthLine team brings professional expertise and a commitment to integrity that sets us apart. No repairs needed. No fees. Just results.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 md:py-16 bg-bg-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-14 items-center">
            <ScrollReveal>
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold uppercase tracking-[0.12em] mb-5">
                  Why Us
                </span>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-fg leading-tight mb-8">
                  Why Homeowners Choose <span className="text-primary">NorthLine</span>
                </h2>
                <ul className="space-y-5">
                  {[
                    "Local team with deep knowledge of PA real estate markets",
                    "Honest, transparent offers with no hidden fees",
                    "Flexible closing dates that work for your schedule",
                    "We handle all paperwork and closing costs",
                    "Track record of helping homeowners in difficult situations",
                    "Fast responses — get an offer within 24 hours",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-4 group">
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-success/10 shrink-0 mt-0.5">
                        <CheckCircle className="w-4 h-4 text-success" />
                      </span>
                      <span className="text-fg-muted leading-relaxed group-hover:text-fg transition-colors duration-200">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
                  alt="Beautiful Pennsylvania home"
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/20 to-transparent" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}

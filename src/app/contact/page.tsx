import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";
import LeadForm from "@/components/LeadForm";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Northline Real Estate. Call us, email us, or fill out our contact form. We respond within 24 hours.",
};

const contactInfo = [
  { icon: Phone, title: "Phone", value: "(484) 796-1144", href: "tel:+14847961144", desc: "Call us anytime" },
  { icon: Mail, title: "Email", value: "general@northline-realestate.com", href: "mailto:general@northline-realestate.com", desc: "We reply within 24 hours" },
  { icon: MapPin, title: "Location", value: "Pennsylvania", href: null, desc: "Serving all of PA" },
  { icon: Clock, title: "Hours", value: "Mon-Sat: 8am-8pm", href: null, desc: "Sunday by appointment" },
];

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Contact Us", href: "/contact" }]} />
      {/* Hero */}
      <section className="pt-[80px] pb-0 bg-gradient-to-br from-primary-dark via-primary to-primary-light relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-10 pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/[0.06] rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/[0.04] rounded-full translate-y-1/3 -translate-x-1/4 blur-2xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 md:px-10 text-center py-10 md:py-16">
          <span className="inline-block text-sm font-bold uppercase tracking-[0.2em] text-accent-light mb-5 font-body">
            Get In Touch
          </span>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Contact <span className="text-gradient">Us</span>
          </h1>
          <p className="text-white/70 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Have questions? Ready to sell? We&apos;re here to help. Reach out and we&apos;ll respond within 24 hours.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-10 md:py-14 bg-white border-b border-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
            {contactInfo.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <div className="glass rounded-2xl p-6 md:p-8 text-center card-hover border border-primary/[0.06] h-full">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary to-primary-light rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary/15">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-fg mb-2">{item.title}</h3>
                  {item.href ? (
                    <a href={item.href} className="text-primary font-semibold text-sm hover:text-primary-light transition-colors duration-300 cursor-pointer">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-fg font-semibold text-sm">{item.value}</p>
                  )}
                  <p className="text-fg-muted text-xs mt-2">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-12 md:py-20 bg-bg-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-14 items-start">
            {/* Left */}
            <div>
              <SectionHeader
                label="Send Us a Message"
                title="Tell Us About Your"
                titleAccent="Property"
                center={false}
                description="Fill out the form and we'll get back to you within 24 hours with information about how we can help."
              />
              <ScrollReveal>
                <div className="mt-10 space-y-6">
                  <div className="glass rounded-2xl p-7 md:p-9 border border-primary/[0.06]">
                    <h4 className="font-heading font-bold text-fg text-lg mb-5">What happens next?</h4>
                    <ol className="space-y-5">
                      {[
                        "We review your property details",
                        "We research comparable sales in your area",
                        "We contact you with a fair cash offer",
                      ].map((step, i) => (
                        <li key={i} className="flex items-start gap-4">
                          <span className="w-8 h-8 bg-gradient-to-br from-accent to-accent-light text-white rounded-lg flex items-center justify-center shrink-0 text-sm font-bold shadow-md shadow-accent/20">
                            {i + 1}
                          </span>
                          <span className="text-fg-muted text-sm leading-relaxed pt-1">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right - Form */}
            <ScrollReveal direction="right">
              <div className="bg-white rounded-3xl p-7 md:p-10 shadow-2xl shadow-primary/[0.06] border border-primary/[0.06]">
                <LeadForm />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}

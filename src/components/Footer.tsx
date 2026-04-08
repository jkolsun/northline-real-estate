import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About Us" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/get-offer", label: "Get Cash Offer" },
];

const situations = [
  "Foreclosure",
  "Inherited Property",
  "Divorce",
  "Relocation",
  "Vacant Property",
  "Behind on Payments",
  "Code Violations",
  "Downsizing",
];

const serviceAreas = [
  { name: "Harrisburg", slug: "harrisburg" },
  { name: "York", slug: "york" },
  { name: "Lancaster", slug: "lancaster" },
  { name: "Reading", slug: "reading" },
  { name: "Lebanon", slug: "lebanon" },
  { name: "Mechanicsburg", slug: "mechanicsburg" },
  { name: "Camp Hill", slug: "camp-hill" },
  { name: "Carlisle", slug: "carlisle" },
  { name: "Hershey", slug: "hershey" },
  { name: "Gettysburg", slug: "gettysburg" },
];

export default function Footer() {
  return (
    <footer>
      {/* CTA Banner */}
      <div className="bg-gradient-to-r from-accent-dark via-accent to-accent-light">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 py-8 md:py-10 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="text-center md:text-left">
            <h2 className="font-heading text-xl sm:text-2xl md:text-3xl font-bold text-primary-dark leading-tight">
              Ready to sell? Get your cash offer today.
            </h2>
            <p className="mt-1.5 text-primary-dark/70 text-sm md:text-base">
              No fees. No commissions. Close on your timeline.
            </p>
          </div>
          <Link
            href="/get-offer"
            className="inline-flex items-center gap-2 bg-primary-dark hover:bg-primary text-white font-bold px-6 py-3 md:px-8 md:py-3.5 rounded-lg text-sm md:text-base transition-colors duration-300 whitespace-nowrap shadow-lg"
          >
            Get My Offer
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Main Footer */}
      <div className="relative bg-[#080d19] overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 md:px-10 py-12 md:py-16">
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-8">
            {/* Brand Column */}
            <div className="col-span-2 md:col-span-1 lg:pr-4">
              <Link href="/" className="inline-block mb-4">
                <img src="/logo.jpeg" alt="NorthLine Properties" className="h-16 w-auto rounded-lg" />
              </Link>
              <p className="text-gray-400 text-sm leading-relaxed mb-5">
                We buy houses in any condition across Pennsylvania. Get a fair
                cash offer with no fees and close on your timeline.
              </p>
              <div className="space-y-3">
                <a href="tel:+14847961144" className="flex items-center gap-2.5 text-gray-400 hover:text-accent-light transition-colors duration-300 text-sm group">
                  <span className="flex items-center justify-center w-7 h-7 rounded-md bg-white/5 group-hover:bg-accent/10 transition-colors duration-300">
                    <Phone className="w-3.5 h-3.5" />
                  </span>
                  (484) 796-1144
                </a>
                <a href="mailto:general@northline-realestate.com" className="flex items-center gap-2.5 text-gray-400 hover:text-accent-light transition-colors duration-300 text-sm group">
                  <span className="flex items-center justify-center w-7 h-7 rounded-md bg-white/5 group-hover:bg-accent/10 transition-colors duration-300">
                    <Mail className="w-3.5 h-3.5" />
                  </span>
                  general@northline-realestate.com
                </a>
                <div className="flex items-center gap-2.5 text-gray-400 text-sm">
                  <span className="flex items-center justify-center w-7 h-7 rounded-md bg-white/5">
                    <MapPin className="w-3.5 h-3.5" />
                  </span>
                  Pennsylvania
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-heading text-base font-bold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="group flex items-center text-gray-400 hover:text-accent-light transition-colors duration-300 text-sm">
                      <span className="inline-block w-0 group-hover:w-4 overflow-hidden transition-all duration-300">
                        <ArrowRight className="w-3 h-3 text-accent-light" />
                      </span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300">
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* We Buy Houses */}
            <div>
              <h4 className="font-heading text-base font-bold text-white mb-4">We Buy Houses</h4>
              <ul className="space-y-2.5">
                {situations.map((situation) => (
                  <li key={situation} className="flex items-center gap-2 text-gray-400 text-sm">
                    <span className="w-1 h-1 rounded-full bg-accent/60 shrink-0" />
                    {situation}
                  </li>
                ))}
              </ul>
            </div>

            {/* Service Areas */}
            <div>
              <h4 className="font-heading text-base font-bold text-white mb-4">Service Areas</h4>
              <div className="grid grid-cols-2 gap-x-3 gap-y-2.5">
                {serviceAreas.map((area) => (
                  <Link key={area.slug} href={`/service-areas/${area.slug}`} className="text-gray-400 hover:text-accent-light transition-colors duration-300 text-sm">
                    {area.name}, PA
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="relative border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 py-5 flex flex-col sm:flex-row justify-between items-center gap-3">
            <p className="text-gray-500 text-xs sm:text-sm">
              &copy; {new Date().getFullYear()} NorthLine Properties. All rights reserved.
            </p>
            <div className="flex items-center gap-4 sm:gap-6">
              <Link href="/faq" className="text-gray-500 hover:text-accent-light transition-colors duration-300 text-xs sm:text-sm">
                Privacy Policy
              </Link>
              <span className="text-gray-700">|</span>
              <Link href="/faq" className="text-gray-500 hover:text-accent-light transition-colors duration-300 text-xs sm:text-sm">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

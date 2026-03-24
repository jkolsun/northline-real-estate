import Link from "next/link";
import { Phone } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface CTABannerProps {
  title?: string;
  subtitle?: string;
}

export default function CTABanner({
  title = "Ready to Sell Your House?",
  subtitle = "Get a fair, no-obligation cash offer today. No fees, no commissions, no hassle.",
}: CTABannerProps) {
  return (
    <section className="py-14 md:py-20 bg-gradient-to-br from-primary-dark via-[#0a2540] to-primary relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -right-20 w-[400px] h-[400px] rounded-full border border-white/[0.05]" />
        <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-white/[0.03]" />
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-white/[0.05] to-transparent rotate-12 origin-top" />
      </div>

      <ScrollReveal>
        <div className="relative max-w-3xl mx-auto px-6 md:px-10 text-center">
          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-[1.15] tracking-tight mb-4">
            {title}
          </h2>
          <p className="text-white/50 text-base md:text-lg mb-8 leading-relaxed max-w-xl mx-auto">
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link
              href="/get-offer"
              className="px-8 py-3.5 bg-accent text-white rounded-full font-bold text-base shadow-lg shadow-accent/25 hover:bg-accent-light hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              Get My Cash Offer
            </Link>
            <a
              href="tel:+14847961144"
              className="flex items-center gap-2.5 px-8 py-3.5 bg-transparent text-white border border-white/30 rounded-full font-bold text-base hover:bg-white/10 hover:border-white/50 transition-all duration-300 cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              Call Us Today
            </a>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

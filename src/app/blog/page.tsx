import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Blog | Cash Home Buying Tips & Advice",
  description: "Expert advice on selling your house fast in Pennsylvania. Tips on cash home buying, avoiding foreclosure, selling inherited property, and more from NorthLine Properties.",
  alternates: { canonical: "/blog" },
};

const posts = [
  {
    slug: "sell-house-fast-harrisburg-pa",
    title: "How to Sell Your House Fast in Harrisburg, PA",
    excerpt: "Discover the fastest ways to sell your Harrisburg home, from cash buyers to pricing strategies that get results in today's market.",
    date: "2026-03-15",
    readTime: "8 min read",
  },
  {
    slug: "cash-home-buyers-vs-real-estate-agent",
    title: "Cash Home Buyers vs. Real Estate Agent: Pros and Cons",
    excerpt: "Weighing your options? Compare the benefits and drawbacks of selling to a cash buyer versus listing with a traditional real estate agent.",
    date: "2026-03-08",
    readTime: "9 min read",
  },
  {
    slug: "selling-inherited-property-pennsylvania",
    title: "Selling an Inherited Property in Pennsylvania: What You Need to Know",
    excerpt: "Navigating probate, taxes, and the sale of an inherited property in PA. A comprehensive guide for estate executors and beneficiaries.",
    date: "2026-02-28",
    readTime: "10 min read",
  },
  {
    slug: "how-cash-home-buying-works",
    title: "How Cash Home Buying Works: A Step-by-Step Guide",
    excerpt: "Curious about the cash home buying process? Learn exactly what happens from your first call to closing day, step by step.",
    date: "2026-02-20",
    readTime: "7 min read",
  },
  {
    slug: "signs-you-should-sell-your-house-as-is",
    title: "5 Signs You Should Sell Your House As-Is",
    excerpt: "Not sure if you should invest in repairs or sell as-is? These five signs indicate it might be time to sell your home without renovating.",
    date: "2026-02-12",
    readTime: "7 min read",
  },
  {
    slug: "avoid-foreclosure-options-pennsylvania",
    title: "How to Avoid Foreclosure in Pennsylvania: Your Options",
    excerpt: "Facing foreclosure in PA? Learn about your legal rights, timeline, and the options available to protect your credit and financial future.",
    date: "2026-02-05",
    readTime: "9 min read",
  },
];

export default function BlogPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Blog", href: "/blog" }]} />

      {/* Hero */}
      <section className="pt-[80px] pb-0 bg-gradient-to-br from-primary-dark via-primary to-primary-light relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-10 pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/[0.06] rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 md:px-10 text-center py-10 md:py-16">
          <span className="inline-block text-sm font-bold uppercase tracking-[0.2em] text-accent-light mb-5 font-body">
            Resources
          </span>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Our <span className="text-gradient">Blog</span>
          </h1>
          <p className="text-white/70 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Expert tips and advice on selling your home fast in Pennsylvania. Learn about cash home buying, foreclosure prevention, and more.
          </p>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {posts.map((post, i) => (
              <ScrollReveal key={post.slug} delay={i * 0.08}>
                <Link href={`/blog/${post.slug}`} className="group block h-full">
                  <article className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-500 h-full flex flex-col">
                    <div className="flex items-center gap-4 text-xs text-fg-muted mb-4">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="font-heading text-xl font-bold text-fg mb-3 group-hover:text-primary transition-colors duration-300 leading-snug">
                      {post.title}
                    </h2>
                    <p className="text-fg-muted text-sm leading-relaxed mb-5 flex-1">
                      {post.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-2 text-accent font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                      Read Article <ArrowRight className="w-4 h-4" />
                    </span>
                  </article>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.northline-realestate.com"),
  title: {
    default: "Northline Real Estate | We Buy Houses in PA | Cash Offers",
    template: "%s | Northline Real Estate",
  },
  description:
    "Northline Real Estate buys houses in any condition across Pennsylvania. Get a fast, fair cash offer with no fees, no commissions. Close on your timeline.",
  keywords: [
    "sell my house fast PA",
    "cash home buyers Pennsylvania",
    "we buy houses PA",
    "sell house as-is",
    "Northline Real Estate",
    "cash offer for house",
    "sell inherited house PA",
    "avoid foreclosure PA",
  ],
  openGraph: {
    title: "Northline Real Estate | We Buy Houses in PA",
    description:
      "Get a fast, fair cash offer for your Pennsylvania home. No fees, no commissions, no repairs needed. Close on your schedule.",
    type: "website",
    locale: "en_US",
    siteName: "Northline Real Estate",
  },
  twitter: {
    card: "summary_large_image",
    title: "Northline Real Estate | We Buy Houses in PA",
    description:
      "Get a fast, fair cash offer for your Pennsylvania home. No fees, no commissions, no repairs needed.",
  },
  alternates: {
    canonical: "/",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="theme-color" content="#0C2340" />
      </head>
      <body className="font-body antialiased text-fg bg-bg">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "RealEstateAgent",
              name: "NorthLine Properties",
              telephone: "(484) 796-1144",
              email: "general@northline-realestate.com",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Harrisburg",
                addressRegion: "PA",
              },
              areaServed: ["Dauphin County", "Cumberland County", "Northumberland County", "Berks County", "Schuylkill County", "York County", "Lancaster County", "Lebanon County", "Adams County", "Franklin County"],
              url: "https://www.northline-realestate.com",
              description: "NorthLine Properties buys houses in any condition across Central Pennsylvania. No repairs, no fees, just results.",
              openingHours: "Mo-Su 00:00-23:59",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "5.0",
                reviewCount: "30",
                bestRating: "5",
                worstRating: "1",
              },
            }),
          }}
        />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}

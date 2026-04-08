import type { MetadataRoute } from "next";

const BASE_URL = "https://www.northline-realestate.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/how-it-works`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/get-offer`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/service-areas`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
  ];

  const serviceAreaCities = [
    "harrisburg", "york", "lancaster", "reading", "lebanon",
    "mechanicsburg", "camp-hill", "carlisle", "hershey",
    "gettysburg", "chambersburg", "hanover",
  ];

  const serviceAreaPages: MetadataRoute.Sitemap = serviceAreaCities.map((city) => ({
    url: `${BASE_URL}/service-areas/${city}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogSlugs = [
    "sell-house-fast-harrisburg-pa",
    "cash-home-buyers-vs-real-estate-agent",
    "selling-inherited-property-pennsylvania",
    "how-cash-home-buying-works",
    "signs-you-should-sell-your-house-as-is",
    "avoid-foreclosure-options-pennsylvania",
  ];

  const blogPages: MetadataRoute.Sitemap = blogSlugs.map((slug) => ({
    url: `${BASE_URL}/blog/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...serviceAreaPages, ...blogPages];
}

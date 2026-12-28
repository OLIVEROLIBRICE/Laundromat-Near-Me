import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { cities } from "@/lib/data";
import { SITE_URL } from "@/lib/seo";
import { popularCities } from "@/lib/popular-cities";
import { cityServiceDefinitions, getEligibleCityServices, getNationalServiceEligibility } from "@/lib/city-service-directories";
import { isIndexableCityGuide } from "@/lib/directory-listings";

export default function sitemap(): MetadataRoute.Sitemap {
  const shortSlugs = new Set(popularCities.map((city) => city.slug));
  const nationalServicePriorities: Record<string, number> = {
    "mobile-payment": .85,
    "large-washers": .9,
  };
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    ...cityServiceDefinitions
      .filter((service) => getNationalServiceEligibility(service.key).indexable)
      .map((service) => ({ url: `${SITE_URL}${service.nationalPath}`, changeFrequency: "weekly" as const, priority: nationalServicePriorities[service.key] ?? .95 })),
    ...getEligibleCityServices().map((entry) => ({ url: `${SITE_URL}${entry.path}`, changeFrequency: "weekly" as const, priority: .75 })),
    ...popularCities.filter((city) => isIndexableCityGuide(city.slug)).map((city) => ({ url: `${SITE_URL}/${city.slug}`, changeFrequency: "weekly" as const, priority: .9 })),
    ...cities.filter((city) => !shortSlugs.has(city.slug) && isIndexableCityGuide(city.slug)).map((city) => ({ url: `${SITE_URL}/laundromats/${city.stateSlug}/${city.slug}`, changeFrequency: "weekly" as const, priority: .8 })),
    { url: `${SITE_URL}/chicago-laundromat-index`, changeFrequency: "monthly", priority: .7 },
    { url: `${SITE_URL}/blog`, changeFrequency: "monthly", priority: .6 },
    ...articles.map((article) => ({ url: `${SITE_URL}/blog/${article.slug}`, changeFrequency: "monthly" as const, priority: .6 })),
    ...["about", "contact"].map((page) => ({ url: `${SITE_URL}/${page}`, changeFrequency: "yearly" as const, priority: .4 })),
  ];
}

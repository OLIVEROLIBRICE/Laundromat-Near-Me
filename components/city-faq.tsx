import Link from "next/link";
import { directoryCities } from "@/lib/directory-listings";
import { absoluteUrl } from "@/lib/seo";
import type { CityListing } from "@/components/laundromat-card";

type Props = {
  cityName: string;
  citySlug: string;
  stateAbbr: string;
  listings: CityListing[];
  neighborhoods?: string[];
};

// Typical wash-cycle ranges from each city's editorial intro copy. Cities not
// listed here get a generic answer that does not invent a price.
const PRICE_RANGES: Record<string, string> = {
  chicago: "$2.50-$4.00",
  bronx: "$3.00-$4.50",
};

export function CityFaq({ cityName, citySlug, stateAbbr, listings, neighborhoods = [] }: Props) {
  if (!listings.length) return null;
  const open24 = listings.filter((listing) => listing.is24Hours).length;
  const washFold = listings.filter((listing) =>
    listing.services.some((service) => /wash\s*&\s*fold/i.test(service)),
  ).length;
  const cardCount = listings.filter((listing) => listing.acceptsCards === true).length;
  const priceRange = PRICE_RANGES[citySlug];
  const areaText = neighborhoods.length
    ? ` Listings cover neighborhoods including ${neighborhoods.slice(0, 3).join(", ")}.`
    : "";

  const faqs = [
    {
      q: `How much does a laundromat cost in ${cityName}?`,
      a: priceRange
        ? `A standard wash cycle in ${cityName}, ${stateAbbr} typically runs ${priceRange}, with dryers and wash-and-fold priced separately. Prices vary by location and machine size, so confirm current pricing with the laundromat before you go.`
        : `Prices vary by location and machine size in ${cityName}, ${stateAbbr}. Confirm current wash, dry, and wash-and-fold pricing directly with the laundromat before you go.`,
    },
    {
      q: `Are there 24-hour laundromats in ${cityName}?`,
      a: open24
        ? `Yes. ${open24} of the ${listings.length} ${cityName} laundromats in this directory are listed as open 24 hours. Hours can change on holidays, so check before a late-night trip.`
        : `None of the ${listings.length} ${cityName} laundromats in this directory are currently listed as open 24 hours. Most open early morning and close in the evening; check each listing for current hours.`,
    },
    {
      q: `Do ${cityName} laundromats take cards or only coins?`,
      a: cardCount
        ? `${cardCount} of the ${listings.length} listed ${cityName} laundromats are confirmed to accept card payment. Others may be coin-operated, so carrying quarters is still a good backup.`
        : `Card acceptance is not confirmed for the ${cityName} listings in this directory yet, and many laundromats are still coin-operated. Carry quarters, and check the listing or call ahead if you need card or mobile payment.`,
    },
    {
      q: `Can I get wash-and-fold service in ${cityName}?`,
      a: washFold
        ? `Yes. ${washFold} of the ${listings.length} ${cityName} laundromats listed here offer drop-off wash-and-fold service.${areaText}`
        : `Wash-and-fold availability is not confirmed for the ${cityName} listings here yet. Call the laundromat to ask about drop-off service and turnaround times.${areaText}`,
    },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${absoluteUrl(`/${citySlug}`)}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  const related = directoryCities
    .filter((city) => city.slug !== citySlug)
    .sort((a, b) => {
      const aSame = a.stateAbbr === stateAbbr ? 0 : 1;
      const bSame = b.stateAbbr === stateAbbr ? 0 : 1;
      return aSame - bSame || b.listings.length - a.listings.length;
    })
    .slice(0, 3);

  return (
    <>
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-5 py-16 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[.18em] text-brand-600">{cityName} laundry FAQ</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">Laundromats in {cityName}: common questions</h2>
          <div className="mt-8 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="font-display text-lg font-extrabold text-ink">{faq.q}</h3>
                <p className="mt-2 leading-7 text-slate-600">{faq.a}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-xs leading-5 text-slate-400">
            Listing details are compiled from directory records and have not been independently verified. Confirm current hours, pricing, services, and availability directly with the business before visiting.
          </p>
        </div>
      </section>
      {related.length > 0 && (
        <section className="border-t border-slate-200 bg-brand-50">
          <div className="mx-auto max-w-5xl px-5 py-12 lg:px-8">
            <h2 className="font-display text-2xl font-extrabold">Laundromats in nearby and popular cities</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {related.map((city) => (
                <Link key={city.slug} href={city.canonicalPath} className="focus-ring rounded-full border border-brand-200 bg-white px-5 py-2.5 text-sm font-extrabold text-brand-700 transition hover:border-brand-300 hover:bg-brand-100">
                  Laundromats in {city.name}, {city.stateAbbr}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}

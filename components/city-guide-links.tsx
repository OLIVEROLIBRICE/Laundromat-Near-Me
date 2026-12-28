import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

type GuideLink = { href: string; anchor: string; text: string };
type SiblingLink = { href: string; anchor: string };

const guide24 = { href: "/blog/laundromats-near-me-open-24-hours", anchor: "our 24-hour laundromat guide", text: "Planning a late trip? Read" };
const guideWashFold = { href: "/blog/self-service-vs-full-service-laundromat", anchor: "self-service vs. wash-and-fold guide", text: "Deciding whether to drop off or do it yourself? Read our" };
const guideChecklist = { href: "/blog/what-to-bring-to-a-laundromat", anchor: "what to bring to a laundromat checklist", text: "First visit or a big load? Start with our" };

const winnerGuideLinks: Record<string, GuideLink> = {
  chicago: guide24,
  bronx: guide24,
  "jersey-city": guide24,
  "san-antonio": guideWashFold,
  seattle: guideWashFold,
  dallas: guideWashFold,
  "san-diego": guideChecklist,
  jacksonville: guideChecklist,
  detroit: guideChecklist,
};

const siblingLinks: Record<string, SiblingLink> = {
  bronx: { href: "/jersey-city", anchor: "Laundromats in Jersey City, NJ" },
  "jersey-city": { href: "/bronx", anchor: "Laundromats in Bronx, NY" },
  dallas: { href: "/laundromats/texas/san-antonio", anchor: "Laundromats in San Antonio, TX" },
  "san-antonio": { href: "/laundromats/texas/dallas", anchor: "Laundromats in Dallas, TX" },
};

export function CityGuideLinks({ citySlug, cityName }: { citySlug: string; cityName: string }) {
  const guide = winnerGuideLinks[citySlug];
  if (!guide) return null;
  const sibling = siblingLinks[citySlug];
  return (
    <section className="border-t border-brand-100 bg-brand-50">
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[.18em] text-brand-600"><BookOpen size={18}/>Plan your visit</p>
        <h2 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">Before you head to a {cityName} laundromat</h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">
          {guide.text}{" "}
          <Link href={guide.href} className="font-bold text-brand-700 underline decoration-brand-200 underline-offset-4">{guide.anchor}</Link>
          , then confirm hours with the business before you go.
        </p>
        {citySlug === "chicago" ? (
          <p className="mt-4 max-w-3xl leading-7 text-slate-600">
            We also checked 25 Chicago storefronts on their own websites in Dec 2026. See the{" "}
            <Link href="/chicago-laundromat-index" className="font-bold text-brand-700 underline decoration-brand-200 underline-offset-4">Chicago laundromat hours and services index</Link>
            {" "}for stated hours, drop-off and pickup options, and published prices.
          </p>
        ) : null}
        {sibling ? (
          <p className="mt-4 leading-7 text-slate-600">
            Nearby option:{" "}
            <Link href={sibling.href} className="focus-ring inline-flex items-center gap-2 font-bold text-brand-700">{sibling.anchor} <ArrowRight size={16}/></Link>
          </p>
        ) : null}
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/site-shell";
import { metaDescription } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Chicago Laundromat Hours and Services Index: 25 Stores Checked | Laundromat Near Me",
  description: metaDescription("We checked 25 Chicago laundromat storefronts on their own websites, Dec 24 to 28, 2026. Four state 24-hour opening daily, 21 state drop-off wash and fold, and published drop-off prices run $1.25 to $1.90 per pound."),
  alternates: { canonical: "/chicago-laundromat-index" },
};

type Store = { name: string; address: string; hours: string; services: string; price?: string; checked: string };

const stores: Store[] = [
  { name: "Wash Smart Lavanderia", address: "2607 W Cermak Rd, Chicago, IL 60608", hours: "Mon to Fri 5am to 12am, Sat and Sun 4am to 12am, last wash 10pm", services: "Self-service, drop-off, pickup and delivery", checked: "Dec 24, 2026" },
  { name: "SpinXpress Laundry, Little Village", address: "3107 W 26th St, Chicago, IL 60623", hours: "Open 24 hours daily", services: "Self-service, wash and fold, pickup and delivery, commercial", checked: "Dec 24, 2026" },
  { name: "Fiestawash Laundry", address: "1734 W 48th St, Chicago, IL 60609", hours: "Mon to Fri 5am to 8pm, Sat and Sun 5am to 8:30pm", services: "Not stated on the checked page", checked: "Dec 24, 2026" },
  { name: "Bears Wash and Fold", address: "3800 S Campbell Ave, Chicago, IL 60632", hours: "6am to 10pm", services: "Wash and fold", checked: "Dec 24, 2026" },
  { name: "Busy B Laundromat, 53rd and Ashland", address: "5345 S Ashland Ave, Chicago, IL 60609", hours: "Daily 6am to 12am", services: "Self-service, card operated", checked: "Dec 25, 2026" },
  { name: "WaveMAX Laundry Chicago", address: "4830 W Diversey Ave, Chicago, IL", hours: "Daily 7am to 10pm", services: "Self-service, drop-off wash and fold, commercial", price: "Drop-off from $1.90/lb, 15 lb minimum", checked: "Dec 26, 2026" },
  { name: "Fresh Laundromat, Little Village", address: "3141 W Cermak Rd, Chicago, IL 60623", hours: "Mon to Fri 6am to 10pm, Sat and Sun 5am to 10pm", services: "Self-service only at this store", checked: "Dec 28, 2026" },
  { name: "Fresh Laundromat, Ashburn", address: "8105 S Cicero Ave, Chicago, IL 60652", hours: "Mon to Fri 6am to 10pm, Sat and Sun 5am to 10pm", services: "Self-service, drop-off, pickup and delivery", price: "Wash and fold $1.85/lb, 15 lb minimum", checked: "Dec 28, 2026" },
  { name: "Speed Queen Laundry", address: "4059 W North Ave, Chicago, IL 60639", hours: "Daily 7am to 11pm", services: "Self-service, drop-off wash and fold", checked: "Dec 28, 2026" },
  { name: "Speed Queen Laundry", address: "3333 N Milwaukee Ave, Chicago, IL 60641", hours: "Daily 5:30am to 12am", services: "Self-service, drop-off, pickup and delivery", checked: "Dec 28, 2026" },
  { name: "Speed Queen Laundry", address: "6808 W Grand Ave, Chicago, IL 60707", hours: "Open 24 hours Sat, Sun, and Mon; Tue to Fri 6am to 12am", services: "Self-service, drop-off, pickup and delivery", checked: "Dec 28, 2026" },
  { name: "Spin It Up Laundry", address: "3710 N Kimball Ave, Chicago, IL 60618", hours: "Daily 6am to 12am, last wash 10:30pm", services: "Self-service, drop-off, pickup and delivery, commercial", price: "Drop-off $1.50/lb next day, $1.75/lb same day", checked: "Dec 28, 2026" },
  { name: "BrightSpin Laundry, Western", address: "6200 N Western Ave, Chicago, IL 60659", hours: "Daily 6am to 10pm, last wash 8:30pm", services: "Self-service, drop-off, pickup and delivery, commercial", price: "Drop-off $1.65/lb, $16.50 minimum", checked: "Dec 28, 2026" },
  { name: "BrightSpin Laundry, Lincoln", address: "5353 N Lincoln Ave, Chicago, IL 60625", hours: "Daily 6am to 12am, last wash 10:30pm", services: "Self-service, drop-off, pickup and delivery, commercial", price: "Drop-off $1.65/lb, $16.50 minimum", checked: "Dec 28, 2026" },
  { name: "South Chicago Coin Laundry", address: "9108 S Commercial Ave, Chicago, IL 60617", hours: "Daily 6am to 9pm", services: "Self-service, drop-off, attended", checked: "Dec 28, 2026" },
  { name: "Wash Smart Lavanderia", address: "2523 W Cermak Rd, Chicago, IL 60608", hours: "Mon to Fri 5am to 12am, Sat and Sun 4am to 12am, last wash 10pm", services: "Self-service, drop-off, pickup and delivery", checked: "Dec 28, 2026" },
  { name: "Wash Smart Lavanderia", address: "4646 S Kedzie Ave, Chicago, IL 60632", hours: "Mon to Fri 5am to 12am, Sat and Sun 4am to 12am, last wash 10pm", services: "Self-service, drop-off, pickup and delivery", checked: "Dec 28, 2026" },
  { name: "Wash Smart Lavanderia", address: "5112 S Kedzie Ave, Chicago, IL 60632", hours: "Open 24 hours daily", services: "Self-service, drop-off, pickup and delivery", checked: "Dec 28, 2026" },
  { name: "Wash Smart Lavanderia", address: "4030 S Western Ave, Chicago, IL 60609", hours: "Open 24 hours daily", services: "Self-service, drop-off, pickup and delivery", checked: "Dec 28, 2026" },
  { name: "Wash Smart Lavanderia", address: "4314 W Marquette Rd, Chicago, IL 60629", hours: "Mon to Fri 5am to 12am, Sat and Sun 4am to 12am, last wash 10pm", services: "Self-service, drop-off, pickup and delivery", checked: "Dec 28, 2026" },
  { name: "Wash Smart Lavanderia", address: "5926 S Kedzie Ave, Chicago, IL 60629", hours: "Mon to Fri 5am to 12am, Sat and Sun 4am to 12am", services: "Self-service, drop-off, pickup and delivery", checked: "Dec 28, 2026" },
  { name: "Wash Smart Lavanderia", address: "3319 W 55th St, Chicago, IL 60632", hours: "Mon to Fri 5am to 12am, Sat and Sun 4am to 12am, last wash 10pm", services: "Self-service, drop-off, pickup and delivery", checked: "Dec 28, 2026" },
  { name: "TapWash Laundry", address: "7067 N Western Ave, Chicago, IL 60645", hours: "Daily 6am to 11pm, last wash 10pm", services: "Self-service, drop-off, pickup and delivery", price: "Drop-off from $1.25/lb, $12.50 minimum", checked: "Dec 28, 2026" },
  { name: "Ta'Da Laundry Co.", address: "1334 W Devon Ave, Chicago, IL 60660", hours: "Daily 6am to 11pm", services: "Self-service, drop-off, pickup and delivery, commercial", checked: "Dec 28, 2026" },
  { name: "Su Primera Lavanderia", address: "4049 S California Ave, Chicago, IL", hours: "Open 24 hours daily", services: "Self-service, attended", checked: "Dec 28, 2026" },
];

const faqs = [
  { q: "How many Chicago laundromats in this index are open 24 hours?", a: "Four of the 25 checked stores state 24-hour opening every day on their own pages: SpinXpress in Little Village, Wash Smart at 5112 S Kedzie Ave, Wash Smart at 4030 S Western Ave, and Su Primera at 4049 S California Ave. Speed Queen at 6808 W Grand Ave states 24 hours Saturday through Monday only. Confirm before a late trip, since holiday hours can differ." },
  { q: "What does drop-off wash and fold cost in Chicago?", a: "Among the checked stores, five operators publish a drop-off price, and those prices run $1.25 to $1.90 per pound, with minimums from $12.50 to $16.50 where stated. That is a range of published prices, not a Chicago average. Most checked stores do not publish a price at all, so ask the store for its rate and minimum before you drop off." },
  { q: "Does this index cover every laundromat in Chicago?", a: "No. It covers 25 storefronts we could check on the businesses' own websites between Dec 24 and 28, 2026. One operator, Wash Smart, runs 8 of the 25, so the counts describe checked stores, not the whole city. Our Chicago directory page lists more locations from supplied records, which we label unverified." },
];

export default function ChicagoIndex() {
  return (
    <PageShell>
      <section className="border-b border-brand-100 bg-brand-50">
        <div className="mx-auto max-w-5xl px-5 py-16">
          <p className="text-sm font-bold uppercase tracking-[.18em] text-coral">Checked data, Dec 2026</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Chicago Laundromat Hours and Services Index</h1>
          <p className="mt-6 max-w-3xl text-xl leading-9 text-slate-600">
            We checked 25 Chicago laundromat storefronts on their own websites between Dec 24 and 28, 2026. Four of the 25 state they are open 24 hours every day. Twenty-one state drop-off wash and fold, and 17 state pickup and delivery. Five operators publish a drop-off price, and those prices run $1.25 to $1.90 per pound. That range covers only stores that publish a price. It is not a Chicago average.
          </p>
          <p className="mt-4 max-w-3xl leading-7 text-slate-600">
            Looking for a store near you? Start with our <Link href="/laundromats/illinois/chicago" className="font-bold text-brand-700 underline decoration-brand-200 underline-offset-4">Chicago laundromat directory</Link>, then confirm hours with the business before you go.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14">
        <h2 className="font-display text-3xl font-extrabold">What the checked stores state</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {[
            ["4 of 25", "state 24-hour opening every day. One more, Speed Queen on Grand Ave, states 24 hours Saturday through Monday."],
            ["21 of 25", "state drop-off wash and fold. Seventeen of the 25 also state pickup and delivery."],
            ["$1.25 to $1.90/lb", "is the published drop-off range from 5 operators covering 6 stores. Minimums apply where stated."],
          ].map(([big, copy]) => (
            <article key={big} className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="font-display text-3xl font-extrabold text-brand-700">{big}</p>
              <p className="mt-3 leading-7 text-slate-600">{copy}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 leading-7 text-slate-600">
          Prices are the thin part of this data, and we would rather say so than fill the gap. Twenty of the 25 stores publish no drop-off price on their own pages. A separate Chicago delivery service, Chicago Laundry Service, listed wash and fold at $2.65 per pound with a $45 minimum on Dec 24, 2026. It has no storefront in this index, so that price sits outside the range above.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-14">
        <h2 className="font-display text-3xl font-extrabold">The 25 checked stores</h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">Hours and services below are what each business states on its own website, with the date we checked. A blank price means the store does not publish one, not that the service is free.</p>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-brand-50 text-slate-700">
              <tr>
                <th className="px-4 py-3 font-bold">Store</th>
                <th className="px-4 py-3 font-bold">Hours stated</th>
                <th className="px-4 py-3 font-bold">Services stated</th>
                <th className="px-4 py-3 font-bold">Published price</th>
                <th className="px-4 py-3 font-bold">Checked</th>
              </tr>
            </thead>
            <tbody>
              {stores.map((s) => (
                <tr key={`${s.name}-${s.address}`} className="border-t border-slate-100 align-top">
                  <td className="px-4 py-3"><span className="font-bold text-slate-800">{s.name}</span><br /><span className="text-slate-500">{s.address}</span></td>
                  <td className="px-4 py-3 text-slate-600">{s.hours}</td>
                  <td className="px-4 py-3 text-slate-600">{s.services}</td>
                  <td className="px-4 py-3 text-slate-600">{s.price ?? "Not published"}</td>
                  <td className="px-4 py-3 text-slate-600">{s.checked}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-14">
        <h2 className="font-display text-3xl font-extrabold">How we built this index</h2>
        <p className="mt-4 leading-7 text-slate-600">
          A store counts here only when its own website states a street address, hours, and services, and we record the date we read them. We checked 27 Chicago records in total. Two stay out of the 25: Bubbleland on Archer, whose own site does not show that store's street address, and Chicago Laundry Service, which is delivery only. Aggregator listings and supplied directory records never enter these counts.
        </p>
        <p className="mt-4 leading-7 text-slate-600">
          One limit matters. Wash Smart runs 8 of the 25 stores. Speed Queen runs 3, Fresh and BrightSpin run 2 each, and 10 records are single-store operators in this set. So these numbers describe the stores we checked, weighted toward chains with websites. They do not describe every laundromat in Chicago, and small stores without websites are missing by design. We will keep checking single-store operators and update this page with new check dates.
        </p>
        <p className="mt-4 leading-7 text-slate-600">
          Hours and prices change. If a store here has moved, changed hours, or wants its record corrected or claimed, <Link href="/contact" className="font-bold text-brand-700 underline decoration-brand-200 underline-offset-4">send us the correction</Link> with a link to the store's own page.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-16">
        <h2 className="font-display text-3xl font-extrabold">Questions about this index</h2>
        {faqs.map((f) => (
          <div key={f.q} className="mt-8">
            <h3 className="font-display text-xl font-extrabold">{f.q}</h3>
            <p className="mt-2 leading-7 text-slate-600">{f.a}</p>
          </div>
        ))}
      </section>
    </PageShell>
  );
}

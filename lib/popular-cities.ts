export type PopularCity = {
  name: string;
  slug: string;
  state: string;
  abbr: string;
  image: string;
  alt: string;
  intro: string;
};

export const popularCities: PopularCity[] = [
  {
    name: "Brooklyn", slug: "brooklyn", state: "New York", abbr: "NY", image: "brooklyn.jpg",
    alt: "Brooklyn skyline along the East River in New York City",
    intro: "Brooklyn has more laundromats per square mile than almost any borough in New York City, and for good reason. The vast majority of apartments in neighborhoods like Bushwick, Flatbush, Crown Heights, and Sunset Park don't come with in-unit washers, making the local laundromat a weekly fixture for most residents. You'll find a heavy concentration of coin laundries along Atlantic Avenue, Flatbush Avenue, and Church Avenue, with most running from 6 AM to 10 PM and a solid number open until midnight or later. Machines typically run $3.00–$4.50 per wash cycle, with larger capacity machines common in family-heavy areas like Bay Ridge and Canarsie. Drop-off service is widely available across the borough if you'd rather leave the folding to someone else, most shops quote same-day or next-morning turnaround. Whether you're a Williamsburg newcomer or a lifelong Bed-Stuy resident, the listings below cover every neighborhood so you can find the closest open location right now."
  },
  {
    name: "Houston", slug: "houston", state: "Texas", abbr: "TX", image: "houston.jpg",
    alt: "Houston cityscape and Texas Medical Center skyline",
    intro: "Houston's sprawling layout means laundromat access varies significantly by neighborhood, density is highest in the inner loop and in working-class communities along the Southwest Freeway corridor, Gulfton, Alief, and the East End. The city's subtropical humidity and frequent rain make quick access to a large-capacity washer more important than in drier markets, especially after flooding events that leave households dealing with soaked linens and clothing. Most Houston laundromats operate from 7 AM to 10 PM, though late-night and 24-hour options exist along major commercial strips like Westheimer and the South Loop. Wash cycles typically run $2.50–$4.00 depending on machine size, making Houston one of the more affordable laundromat markets in a major US city. Many locations in the Gulfton and Sharpstown areas are bilingual-friendly with Spanish-speaking staff and signage. The listings below cover all of Houston's major neighborhoods and suburbs, filter by hours or amenities to find exactly what you need."
  },
  {
    name: "Bronx", slug: "bronx", state: "New York", abbr: "NY", image: "bronx.jpg",
    alt: "Aerial view of Yankee Stadium and the Bronx, New York",
    intro: "This guide lists 75 Bronx laundromats. Pick by neighborhood first, then check whether the listing is self-service, wash and fold, or pickup and delivery. On Dec 30, 2026 we checked 12 Bronx storefronts on their own websites: 6 state they are open 24 hours every day, and published wash and fold prices at two checked stores were $1.19 and $1.39 per pound, minimums apply. All other records are supplied and not independently verified, so confirm hours, prices, and services with the business before you go."
  },
  {
    name: "Queens", slug: "queens", state: "New York", abbr: "NY", image: "queens.jpg",
    alt: "Flushing Meadows Corona Park in Queens, New York",
    intro: "Queens is the most ethnically diverse urban county in the United States, and its laundromat landscape reflects that. From Jackson Heights and Flushing to Jamaica, Astoria, and Richmond Hill, nearly every major neighborhood has a cluster of coin laundries within a few blocks, often serving communities where shared laundry facilities in buildings are overcrowded or nonexistent. Laundromats in Queens tend to run competitive pricing, typically $2.75–$4.25 per wash, and hours are generally long, with many locations open from 6 AM through midnight. The Flushing and Jackson Heights corridors are especially well-served, with some 24-hour options catering to shift workers in the healthcare and service industries. Card-operated machines are increasingly common in newer or renovated shops across the borough. If you're near JFK or in a transitional housing situation, several locations near Springfield Gardens and South Ozone Park offer extended hours. Find the closest Queens laundromat to you using the full listings directory below."
  },
  {
    name: "Philadelphia", slug: "philadelphia", state: "Pennsylvania", abbr: "PA", image: "philadelphia.jpg",
    alt: "Philadelphia skyline in Pennsylvania",
    intro: "Philadelphia's rowhouse-heavy housing stock means in-unit laundry is common in owner-occupied homes but far less guaranteed in rentals, particularly in high-renter neighborhoods like West Philly, Kensington, North Philly, and parts of South Philadelphia. The city's laundromat network is densest along commercial corridors including Baltimore Avenue, Germantown Avenue, and Frankford Avenue. Most Philadelphia laundromats operate from 7 AM to 9 or 10 PM, with a handful of 24-hour locations scattered across the city. Wash cycle prices typically run $2.50–$3.75, keeping Philly on the more affordable end compared to New York. Drop-off wash-and-fold service is available at a majority of locations, usually priced per pound with same-day or next-day turnaround. Several spots in Fishtown and Northern Liberties have upgraded to app-based payment and notifications systems as the neighborhoods have gentrified. Whether you're near Temple, Drexel, or deep in Roxborough, the listings below cover every corner of the city."
  },
  {
    name: "San Francisco", slug: "san-francisco", state: "California", abbr: "CA", image: "san-francisco.jpg",
    alt: "Aerial view of San Francisco, California",
    intro: "San Francisco's housing density and notoriously small apartment footprints make laundromats a necessity for a large share of the city's renters. Neighborhoods like the Tenderloin, Mission District, Excelsior, and Outer Sunset are particularly well-served, while areas like Pacific Heights and Noe Valley have fewer options given lower rental density. Prices in San Francisco run higher than most US cities, expect $3.50–$5.50 per wash cycle, reflecting the city's broader cost of living. Most laundromats operate from 7 AM to 10 PM, though the Mission and SoMa corridors have several late-night options. The city has seen a notable shift toward card and app-based payments at newer locations, with some spots eliminating coins entirely. Drop-off laundry service is widely available and particularly popular among tech workers and busy professionals, same-day service is common if you arrive before 11 AM. Find every San Francisco laundromat by neighborhood using the full directory listings below."
  },
  {
    name: "Tampa", slug: "tampa", state: "Florida", abbr: "FL", image: "tampa.jpg",
    alt: "Downtown Tampa skyline in Florida",
    intro: "Tampa's laundromat network is concentrated in its higher-density rental corridors, particularly in Ybor City, West Tampa, Seminole Heights, and parts of New Tampa, while more suburban areas of the city rely on a sparser distribution of larger-format coin laundries near major retail strips. Florida's year-round heat and frequent storms make quick access to high-capacity machines important, especially during hurricane season when households may need to wash large volumes of bedding and clothing on short notice. Most Tampa laundromats operate from 7 AM to 9 PM, with a smaller number running 24 hours along major corridors like Hillsborough Avenue and Nebraska Avenue. Wash cycles typically run $2.25–$3.75, making Tampa one of the more affordable laundromat cities in Florida. Several locations near USF and the University of Tampa area cater to student schedules with late evening hours. Browse all Tampa laundromat listings below, filterable by neighborhood, hours, and available amenities."
  },
  {
    name: "Newark", slug: "newark", state: "New Jersey", abbr: "NJ", image: "newark.jpg",
    alt: "Aerial view of downtown Newark, New Jersey",
    intro: "Newark is one of the most laundromat-accessible cities in New Jersey, with a dense network of coin laundries spread across neighborhoods like the Ironbound, the South Ward, the North Ward, and Downtown. The city's high proportion of renters, particularly in multi-family housing stock throughout the Ironbound and Vailsburg, means most residents depend on local laundromats for weekly washing. Springfield Avenue and Ferry Street are among the busiest laundromat corridors in the city. Hours run long across most Newark locations, many open as early as 6 AM and stay open until 10 or 11 PM, and wash prices typically range from $2.75–$4.00 per cycle. The Ironbound neighborhood's large Brazilian and Portuguese community has shaped a number of laundromats in that area into full-service operations with drop-off, alterations referrals, and extended hours. If you're commuting through Newark Penn Station or staying in the area short-term, several downtown locations are within a 10-minute walk. Find the full list of Newark laundromats below."
  },
  {
    name: "Jacksonville", slug: "jacksonville", state: "Florida", abbr: "FL", image: "jacksonville.jpg",
    alt: "Jacksonville skyline along the St. Johns River in Florida",
    intro: "This guide lists 15 Jacksonville laundromats. Pick by neighborhood first, then check whether the listing is self-service, wash and fold, or pickup and delivery. On Jan 1, 2027 we checked 8 Jacksonville storefronts on their own websites: 1 of the 8 states it is open 24 hours, and published drop-off prices in that checked set run $1.30 to $2.00 per pound, minimums apply. All other records are supplied and not independently verified, so confirm hours, prices, and services with the business before you go."
  },
  {
    name: "Phoenix", slug: "phoenix", state: "Arizona", abbr: "AZ", image: "phoenix.jpg",
    alt: "Aerial view of downtown Phoenix, Arizona",
    intro: "Phoenix's laundromat landscape is shaped by its grid-street sprawl and the high proportion of renters in apartment complexes, many of which have shared on-site laundry facilities, but enough that don't to sustain a strong network of standalone coin laundromats across the metro. Neighborhoods with the highest laundromat density include South Phoenix, Central Phoenix near the light rail corridor, and parts of Maryvale and Glendale. The extreme summer heat, regularly above 110°F from June through August, makes fast, climate-controlled laundry turnaround especially valuable. Most Phoenix laundromats are air-conditioned, open from 6 AM to 10 PM, and located near major arterials like McDowell Road, Indian School Road, and Van Buren Street. Wash cycle prices typically run $2.25–$3.75, with larger machines priced higher. A growing number of locations offer app-based machine activation, letting you start a cycle from your phone without feeding coins or a card. Use the listings below to find the closest Phoenix laundromat by neighborhood or zip code."
  },
  {
    name: "Long Beach", slug: "long-beach", state: "California", abbr: "CA", image: "long-beach.jpg",
    alt: "Long Beach waterfront and skyline in California",
    intro: "Long Beach sits at the intersection of dense urban rental housing and a working port economy, a combination that sustains a well-distributed network of laundromats across nearly every neighborhood in the city. Central Long Beach, North Long Beach, and Cambodian Town along Anaheim Street are among the most laundromat-dense areas, while the coastal neighborhoods near Belmont Shore and Naples have fewer but newer facilities. Prices in Long Beach are more moderate than Los Angeles proper, typically $3.00–$4.50 per wash cycle, though newer laundromats with modern equipment skew toward the higher end. Most locations open by 6 or 7 AM and close between 9 and 11 PM, with a handful running overnight near downtown. Drop-off wash-and-fold service is offered at many Long Beach laundromats, popular with the city's large population of healthcare workers at nearby St. Mary and Long Beach Memorial. Card and app-based payments are increasingly standard at renovated locations. Find every Long Beach laundromat below, organized by neighborhood."
  },
  {
    name: "Milwaukee", slug: "milwaukee", state: "Wisconsin", abbr: "WI", image: "milwaukee.jpg",
    alt: "Milwaukee skyline in Wisconsin",
    intro: "Milwaukee's laundromat network is concentrated in the city's north and south sides, where a high proportion of renters in older multi-family housing stock depend on neighborhood coin laundries for weekly washing. Clarke Square, Lindsey Heights, Metcalfe Park, and the Walker's Point area are among the most densely served neighborhoods. North Avenue, Fond du Lac Avenue, and South 16th Street are key laundromat corridors. Milwaukee winters are a relevant factor, temperatures regularly drop below zero from December through February, making a warm, well-maintained laundromat more than a convenience. Most Milwaukee laundromats open at 6 or 7 AM and close between 9 and 10 PM, with a smaller number staying open until midnight during weekends. Wash cycle prices are among the most affordable of any major Midwestern city, typically running $2.00–$3.25 per load. Several locations in the Latinx community along National Avenue and Cesar Chavez Drive offer bilingual service and extended weekend hours. Browse all Milwaukee laundromat listings below."
  },
  {
    name: "Staten Island", slug: "staten-island", state: "New York", abbr: "NY", image: "staten-island.jpg",
    alt: "Scenic overlook on Staten Island, New York",
    intro: "Staten Island is the most suburban of New York City's five boroughs, and its laundromat landscape reflects that, density is lower than Brooklyn or the Bronx, but the North Shore neighborhoods of St. George, Port Richmond, Stapleton, and New Brighton are well-served by a cluster of coin laundries within walking distance of most rental apartments. The South Shore and Mid-Island areas, dominated by single-family homes, have fewer laundromats but several large-format locations near commercial strips like Richmond Avenue and Hylan Boulevard. Prices on Staten Island track with New York City broadly, wash cycles run $3.00–$4.50, though some older locations have held lower coin prices for longtime customers. Hours typically run 7 AM to 9 or 10 PM across most of the island. For residents near the St. George Ferry Terminal, several laundromats in the North Shore area are accessible by bus and make a practical stop during a commute. Find the full list of Staten Island laundromats by neighborhood below."
  },
  {
    name: "Jersey City", slug: "jersey-city", state: "New Jersey", abbr: "NJ", image: "jersey-city.jpg",
    alt: "Journal Square cityscape in Jersey City, New Jersey",
    intro: "This guide lists 15 Jersey City laundromats. Pick by neighborhood first, then check whether the listing is self-service, wash and fold, or pickup and delivery. On Dec 31, 2026 we checked 6 Jersey City storefronts on their own websites: 1 of the 6 states it is open 24 hours, and none of the 6 published a clear per-pound drop-off price we could verify. All other records are supplied and not independently verified, so confirm hours, prices, and services with the business before you go."
  },
  {
    name: "Las Vegas", slug: "las-vegas", state: "Nevada", abbr: "NV", image: "las-vegas.jpg",
    alt: "Aerial view of the Las Vegas skyline in Nevada",
    intro: "Las Vegas has a larger laundromat market than most cities its size, driven by a high transient population, a large service-industry workforce living in apartment complexes, and a significant number of extended-stay visitors who need laundry access mid-trip. The highest concentration of laundromats is in the neighborhoods surrounding the Strip, particularly in the corridor between Tropicana and Sahara Avenues, as well as in North Las Vegas and the eastern residential areas near Nellis. Most Vegas laundromats lean toward long hours, with many open from 6 AM to midnight and a notable number running 24 hours to serve casino and hospitality workers on overnight shifts. Wash cycle prices typically run $2.50–$4.00. The city's extreme summer heat, often above 110°F from June through September, makes air-conditioned laundromats a genuine comfort, and most locations are fully climate-controlled. A number of laundromats near the UNLV campus cater specifically to students with late-night hours and card payment options. Browse all Las Vegas laundromat listings below."
  }
];

export const getPopularCity = (slug: string) => popularCities.find((city) => city.slug === slug);

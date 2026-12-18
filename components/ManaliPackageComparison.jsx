import Link from "next/link";
import { CHANDIGARH_HIMACHAL_TOUR, MANALI_DELHI_TOUR, MANALI_HUB, SISSU_TOUR, tourHref } from "../lib/destinationGrowth";
import { MANALI_COUPLE_PRICE, MANALI_COUPLE_SLUG } from "../lib/manaliCouple";
import { track, waLink } from "../lib/whatsapp";

const packageFacts = {
  [SISSU_TOUR]: {
    name: "Manali, Solang Valley & Sissu",
    route: "Delhi → Delhi",
    stays: "2 hotel nights in Manali",
    road: "Overnight from Delhi; confirm return arrival time",
    details: "Includes return group transport and sightseeing in Manali, Kullu and Kasol. Solang Valley, Atal Tunnel and Sissu depend on road access.",
  },
  "manali-kasol-tour-package-from-delhi-3-nights-4-days": {
    name: "Manali & Kasol with rafting",
    route: "Delhi → Delhi",
    stays: "2 nights in Manali, 1 in Kasol",
    road: "Overnight to Manali before Day 1; return drive starts on Day 4",
    details: "Includes return transport, Kullu river rafting and sightseeing. Check the meal plan and rafting availability for your dates.",
  },
  [MANALI_DELHI_TOUR]: {
    name: "6-day Manali & Kasol group tour",
    route: "Delhi → Delhi",
    stays: "2 nights in Manali, 1 in Kasol",
    road: "2 nights on the road",
    details: "Includes return AC Volvo or Tempo Traveller transport, 2 hotel nights in Manali, 1 stay night in Kasol and 6 meals.",
  },
  "himachal-backpacking-tour-manali-kasol-and-jibhi-5d-4n": {
    name: "Manali, Kasol & Jibhi backpacking trip",
    route: "Delhi → Delhi",
    stays: "2 nights in Manali, 1 in Kasol, 1 in Jibhi or Banjar",
    road: "Overnight transfers in addition to stays",
    details: "Includes 2 nights in Manali, 1 in Kasol and 1 in Jibhi or Banjar, with 8 meals, return transport and rafting as listed.",
  },
  "naggar-baralacha-la-bijli-mahadev-himachal-trip": {
    name: "Naggar, Lahaul & Bijli Mahadev",
    route: "Delhi → Delhi",
    stays: "2 stay nights in Manali",
    road: "2 overnight coach journeys",
    details: "Includes return AC Volvo transport, local sightseeing and the Bijli Mahadev trek. Confirm Baralacha La access for your dates.",
  },
  [CHANDIGARH_HIMACHAL_TOUR]: {
    route: "Chandigarh → Chandigarh",
    stays: "2 nights in Shimla, 1 in Kasol, 2 in Manali",
    road: "Daytime transfers planned",
  },
  [MANALI_COUPLE_SLUG]: {
    name: "Private Manali honeymoon for two",
    route: "Manali → Manali",
    stays: "6 nights",
    details: "A private itinerary with local sightseeing options. Confirm the hotel, meals and local transport in the written quote. Travel to Manali is separate.",
  },
};

export default function ManaliPackageComparison({ tours, site }) {
  const offers = [...tours].sort((a, b) => {
    const aPrice = a.slug === MANALI_COUPLE_SLUG ? Infinity : Number(a.price) || Infinity;
    const bPrice = b.slug === MANALI_COUPLE_SLUG ? Infinity : Number(b.price) || Infinity;
    return aPrice === bPrice ? 0 : aPrice < bPrice ? -1 : 1;
  });

  return (
    <ul className="package-comparison">
      {offers.map((tour) => {
        const facts = packageFacts[tour.slug];
        const name = facts?.name || tour.title;
        const isCouple = tour.slug === MANALI_COUPLE_SLUG;
        const price = Number(tour.price);
        const priceLabel = isCouple ? `${MANALI_COUPLE_PRICE} for two` : price > 0 ? `From ₹${price.toLocaleString("en-IN")} per person` : "Request a quote";
        const datesPrompt = `Hi Humsafar! I’d like to check dates and prices for ${name}.\nPreferred dates: __\n${isCouple ? "Travellers: 2" : "Travellers: __"}\nPlease confirm availability, room sharing and the total including any taxes.`;

        return (
          <li className="package-option" key={tour._id || tour.slug}>
            <div>
              <h3><Link href={tourHref(tour.slug)}>{name}</Link></h3>
              <p className="price"><strong>{priceLabel}</strong></p>
              <p className="terms">{tour.slug === SISSU_TOUR && price === 5999 ? "Quad sharing · 5% GST extra." : tour.taxNote || "Confirm taxes and room sharing in your quote."}</p>
            </div>
            <div className="summary">
              {tour.duration && <p><strong>Listed duration</strong> {tour.duration}</p>}
              {facts?.route && <p><strong>Starts → ends:</strong> {facts.route}</p>}
              {facts?.stays && <p><strong>Stay nights:</strong> {facts.stays}</p>}
              {facts?.road && <p><strong>Road travel:</strong> {facts.road}</p>}
              {facts?.details && <p>{facts.details}</p>}
            </div>
            <div className="actions">
              <Link href={tourHref(tour.slug)}>View itinerary</Link>
              <a href={waLink(site, datesPrompt, MANALI_HUB)} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { event_label: `manali_hub_package:${tour.slug}` })}>Check dates on WhatsApp</a>
            </div>
          </li>
        );
      })}
      <style jsx>{`
        .package-comparison {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 360px), 1fr));
          gap: 16px;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .package-option {
          display: flex;
          flex-direction: column;
          gap: 14px;
          min-width: 0;
          padding: 20px;
          border: 1px solid #dbe4e8;
          border-radius: 16px;
          background: #fff;
        }
        h3 { font-size: 20px; line-height: 1.35; margin: 0 0 8px; }
        p { font-size: 15px; line-height: 1.55; margin: 0; color: #334155; }
        .price { font-size: 17px; color: #064e3b; }
        .terms { font-size: 14px; margin-top: 3px; }
        .summary { display: grid; gap: 6px; }
        .summary strong { color: #1e293b; margin-right: 4px; }
        .actions { display: flex; align-items: center; flex-wrap: wrap; gap: 6px 20px; margin-top: auto; }
        h3 :global(a), .actions :global(a) { color: #065f46; text-decoration: underline; text-underline-offset: 3px; }
        .actions :global(a) { font-size: 15px; font-weight: 700; min-height: 44px; display: inline-flex; align-items: center; }
      `}</style>
    </ul>
  );
}

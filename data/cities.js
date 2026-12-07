// Cities for the "Manali tour packages from ..." pages (/manali-tour-packages/[city]).
// Keep the facts here plain and checkable. Flight times are rough, so they are worded that way.
export const CITIES = {
  mumbai: {
    name: "Mumbai",
    intro: "Planning Manali from Mumbai? Compare our Delhi-departure Manali group itineraries and confirm the pickup before booking your Mumbai–Delhi journey. Flights and trains from Mumbai are separate unless stated in your package quote.",
    reach: "Mumbai and Delhi are connected by direct flights and trains. Compare routes against your confirmed group pickup time; arriving a day earlier can help protect against travel delays. Confirm the Delhi meeting point and any transfer arrangements with our team before purchasing tickets.",
  },
  pune: {
    name: "Pune",
    intro: "Planning a Manali tour from Pune? Our listed group journeys typically begin from Delhi. Review Manali package prices and schedules, then arrange Pune–Delhi travel to match the confirmed pickup. Check individual packages for inclusions and exclusions.",
    reach: "You can compare flights and trains between Pune and Delhi. Allow for possible delays and confirm your Delhi pickup time before booking onward travel. A day of buffer can be helpful when connecting to a fixed group departure.",
  },
  bangalore: {
    name: "Bangalore",
    intro: "Bangalore to Manali is a long way, so the smart plan is one flight to Delhi and then the group trip from there. You skip the hassle of arranging buses, stays and a driver in the mountains yourself.",
    reach: "A flight from Bangalore to Delhi takes roughly two and a half to three hours. Land in Delhi the day before your batch leaves, so you are not rushing to the pickup point.",
  },
  hyderabad: {
    name: "Hyderabad",
    intro: "Travelling to Manali from Hyderabad? Fly to Delhi, join our batch and let us handle the road travel, the stays and the plan. It works well for friends, couples and solo travellers.",
    reach: "A flight from Hyderabad to Delhi takes roughly two hours. Plan to arrive in Delhi the day before your batch departs.",
  },
  ahmedabad: {
    name: "Ahmedabad",
    intro: "From Ahmedabad, Delhi is a short flight away, and that is where our Manali group trips begin. Join a batch, meet your trip captain and travel to the mountains with the group.",
    reach: "A flight from Ahmedabad to Delhi takes under two hours. Arrive in Delhi the day before your batch leaves.",
  },
  gwalior: {
    name: "Gwalior",
    intro: "Humsafar Community is based in Gwalior. Our Friday and Saturday Manali–Kasol group departures start in Delhi. If you’re joining from Gwalior, plan your travel to the Delhi meeting point separately.",
    reach: "Trains connect Gwalior and Delhi. Plan your journey to the Delhi meeting point separately and confirm the pickup location and time for your chosen trip before you book connecting travel.",
  },
};

export const CITY_SLUGS = Object.keys(CITIES);

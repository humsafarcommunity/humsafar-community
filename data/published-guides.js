import { LADAKH_HUB, LADAKH_SEASONS, ZANSKAR_ENQUIRY, ZANSKAR_GUIDE, blogHref } from "../lib/destinationGrowth";

const lehAdvisory = "https://leh.nic.in/48-hours-acclimatization-for-tourists-arriving-in-leh/";
const ladakhTourism = "https://www.tourism.ladakh.gov.in/";
const travelAdvisory = "https://tourism.ladakh.gov.in/advisory";
const kargilGuide = "https://kargil.nic.in/tourist-place/zanskar/";
const kargilAccess = "https://kargil.nic.in/how-to-reach/";

const heading = (text) => ({ type: "h2", text });
const paragraph = (text) => ({ type: "para", text });
const list = (...items) => ({ type: "list", items });

const guides = [
  {
    slug: LADAKH_SEASONS,
    title: "Best Time to Visit Ladakh for a First Trip",
    seoTitle: "Best Time to Visit Ladakh | First-Trip Guide",
    seoDesc: "Compare Ladakh in summer, autumn, spring and winter. Choose a month for Leh, Nubra and Pangong, and check what access and acclimatization require.",
    excerpt: "June through August is a practical starting point for a first trip. Compare the seasons, then plan around current road access and time to acclimatize in Leh.",
    coverImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Leh_Palace_-_Leh_-_Ladakh_-_View_from_Shanti_Stupa.jpg/1280px-Leh_Palace_-_Leh_-_Ladakh_-_View_from_Shanti_Stupa.jpg",
    coverImageAlt: "Leh Palace above the city of Leh, seen from Shanti Stupa in Ladakh",
    coverImageCredit: {
      author: "Sumit Das",
      source: "https://commons.wikimedia.org/wiki/File:Leh_Palace_-_Leh_-_Ladakh_-_View_from_Shanti_Stupa.jpg",
    },
    tags: ["Ladakh", "Leh", "Seasonal travel"],
    readTime: 5,
    content: [
      heading("June to August for a first trip"),
      paragraph("Start with the summer months if this is your first visit and you want to combine Leh with Nubra Valley or Pangong Lake. Compare how many days you have after arriving in Leh and choose the stops you can reach without rushing. Road and pass access still depend on conditions. Keep your first 48 hours in Leh free of high-altitude excursions, as advised by the [District Leh administration](" + lehAdvisory + ")."),
      heading("September and October for a flexible plan"),
      paragraph("Early autumn can work if you can move your travel dates or leave out a stop when conditions change. Confirm accommodation and transport for each overnight stay. Keep a spare day before your return flight, and check the [Ladakh Tourism travel advisory](" + travelAdvisory + ") before committing to a higher-altitude route."),
      heading("Spring and winter for a shorter, weather-led trip"),
      paragraph("In spring, plan what you can do around Leh and add more distant stops only after checking access. Winter has its own appeal, but cold and weather can limit travel. Choose the season for the experience you actually want, then check the [Ladakh Tourism seasonal guide](" + ladakhTourism + "). If your decision is mainly about driving into Ladakh, read the [Ladakh road-trip season guide](/blog/best-time-ladakh-road-trip)."),
      heading("What to confirm before booking"),
      list(
        "Confirm your arrival and departure dates and allow at least 48 hours for acclimatization after arriving in Leh before visiting higher areas.",
        "Check which passes and roads are open, and confirm accommodation and return transport.",
        "Check applicable permits and fees for your route and nationality using the current Ladakh Tourism and District Leh guidance."
      ),
      paragraph("For an example route and help with dates, see our [Ladakh trip planning and enquiries](" + LADAKH_HUB + "). If Padum is on your list, use the separate [Zanskar Valley guide](" + blogHref(ZANSKAR_GUIDE) + ") to check what the Kargil approach requires."),
    ],
  },
  {
    slug: ZANSKAR_GUIDE,
    title: "Zanskar Valley Travel Guide: Padum, Karsha and Sani",
    seoTitle: "Zanskar Valley Travel Guide | Padum & Karsha",
    seoDesc: "Plan a Zanskar Valley trip around Padum, Karsha and Sani. See a flexible itinerary, what to check on the approach from Kargil and how to enquire.",
    excerpt: "Base your Zanskar trip in Padum, with time for Karsha and Sani. Check the Kargil approach before booking transport and leave a buffer for road changes.",
    coverImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Karsha_Monestry.jpg/1280px-Karsha_Monestry.jpg",
    coverImageAlt: "White buildings of Karsha Monastery above the Padum Valley in Zanskar",
    coverImageCredit: {
      author: "Darshan Ganapathy",
      source: "https://commons.wikimedia.org/wiki/File:Karsha_Monestry.jpg",
    },
    tags: ["Zanskar", "Padum", "Karsha"],
    readTime: 5,
    content: [
      heading("Approaching Zanskar from Kargil"),
      paragraph("The route described by District Kargil runs through Suru Valley and past Rangdum before crossing Penzi La toward Padum. Snow and road conditions can affect this approach. Ask your driver or transport operator to confirm the full route shortly before departure, then check [District Kargil's access guidance](" + kargilAccess + ") and the [Ladakh Tourism travel advisory](" + travelAdvisory + ")."),
      heading("A flexible itinerary around Padum"),
      list(
        "Day 1: Start in Kargil and travel toward Padum if the route is confirmed open. Keep the day for the drive, and arrange your arrival and accommodation before setting out.",
        "Day 2: Base yourself in Padum and visit Karsha Gompa. Leave time to return to Padum before adding a second stop.",
        "Day 3: Visit Sani Gompa, on the Kargil side of Padum. If a road delay changes your schedule, keep this day flexible rather than cutting into your onward travel.",
        "Return day: Reconfirm the route and allow a spare day between leaving Padum and any onward flight or train."
      ),
      paragraph("The [District Kargil Zanskar guide](" + kargilGuide + ") describes Karsha and Sani and their locations relative to Padum. Confirm visiting hours locally."),
      heading("What to arrange before leaving Kargil"),
      list(
        "Confirm transport, your Padum stay and how you will return. Ask where you can reliably stop for supplies.",
        "Check route access and any permit requirements for your route and nationality. Verify both outbound and return conditions.",
        "If your trip includes arrival in Leh, follow the [District Leh acclimatization guidance](" + lehAdvisory + ") before travelling onward to higher areas."
      ),
      paragraph("For more help choosing dates, read [best time to visit Ladakh](" + blogHref(LADAKH_SEASONS) + "). For personal planning help, [tell us your travel month, starting city and group size](" + ZANSKAR_ENQUIRY + ")."),
    ],
  },
].map((guide) => ({
  _id: `published-${guide.slug}`,
  id: `published-${guide.slug}`,
  category: "Travel Planning",
  author: "Humsafar Team",
  publishedAt: "2026-12-02",
  coverImage: "",
  ...guide,
}));

const manaliWinterGuide = {
  slug: "manali-in-winter-dec-feb-snow-temperature-and-what-to-pack",
  title: "Manali in Winter: Where to Look for Snow and What to Pack",
  seoTitle: "Manali in Winter: Where to Look for Snow and What to Pack",
  seoDesc: "Plan a winter weekend in Manali with a flexible day for Solang Valley or Sissu. See what to pack and where to check road access before you leave.",
  excerpt: "Base yourself in Manali and keep one day flexible for Solang Valley or Sissu. Check road access before you set out, and have a plan for a day in town.",
  directAnswer: "For a winter weekend, spend one day in Manali and keep another flexible for Solang Valley or Sissu. Check the weather and road access before setting out. Pack thermal layers, a waterproof jacket and boots with grip for wet or icy ground.",
  coverImage: "https://upload.wikimedia.org/wikipedia/commons/a/a7/View_of_Solang_Valley_in_Winter.jpg",
  coverImageAlt: "Snow-covered slopes in Solang Valley near Manali in winter",
  coverImageCredit: {
    author: "Astajyoti1",
    source: "https://commons.wikimedia.org/wiki/File:View_of_Solang_Valley_in_Winter.jpg",
  },
  updatedAt: "2026-12-05T07:09:06Z",
  readTime: 3,
  content: [
    heading("How to spend two winter days in Manali"),
    paragraph("Spend your first day in town. Walk around Old Manali or visit Hadimba Temple if paths are clear, and leave time for a hot lunch. Book a stay you would be happy to spend time in if the weather turns. Ask the hotel about room heating and whether a taxi can reach the entrance."),
    paragraph("Keep day two for Solang Valley or Sissu. Start with Solang if you want a shorter outing. Consider Sissu through the Atal Tunnel if your driver confirms the route is open in both directions. If access changes, use the day for Manali instead. Read our [Atal Tunnel and Sissu day-trip guide](/blog/atal-tunnel-and-sissu-day-trip-from-manali-complete-guide) for the route and stops."),
    heading("Does it snow in Manali town?"),
    paragraph("[Himachal Tourism lists December through February as winter](https://himachaltourism.gov.in/destination/winter/). Snow on your dates can vary between Manali town and higher places such as Solang Valley. Before booking a trip built around snow, ask your hotel or driver where visitors have seen snow recently and which places vehicles are currently reaching."),
    heading("Check the route before leaving"),
    paragraph("Check the [IMD Shimla forecast](https://mausam.imd.gov.in/shimla/) and the [Lahaul and Spiti district road status](https://hplahaulspiti.nic.in/road-status/). On the morning of the trip, ask your driver about the exact stretch you plan to use, any vehicle restrictions and when you need to turn back. Check access to Rohtang Pass separately from the Atal Tunnel route. Keep time in hand before your return bus if you're travelling after a spell of snow."),
    heading("What to actually pack"),
    list(
      "Wear a thermal base layer, a fleece or wool mid-layer and a windproof, waterproof jacket.",
      "Pack waterproof footwear with grip and bring spare socks for slush. If you plan to rent boots, check sizes and availability before counting on them.",
      "Carry warm gloves, a hat and sunglasses. Keep a dry layer handy for the ride back."
    ),
    paragraph("If you would like transport and stays arranged, [compare Manali tour packages](/manali-tour-packages) and ask which stops can be swapped if a road closes. For a longer gear checklist, see our [detailed Manali winter packing guide](/blog/manali-in-winter-2026-snow-temperature-and-complete-packing-guide)."),
  ],
};

export function withPublishedGuides(blogs) {
  const existingSlugs = new Set(blogs.map(({ slug }) => slug));
  const revisedBlogs = blogs.map((blog) => {
    if (blog.slug !== manaliWinterGuide.slug) return blog;

    // Let later changes published in Sanity take precedence over this revision.
    const lastUpdated = Date.parse(blog._updatedAt || blog.updatedAt);
    if (lastUpdated > Date.parse(manaliWinterGuide.updatedAt)) return blog;

    return { ...blog, ...manaliWinterGuide };
  });
  return [...guides.filter(({ slug }) => !existingSlugs.has(slug)), ...revisedBlogs];
}

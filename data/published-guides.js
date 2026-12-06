import { LADAKH_HUB, MANALI_HUB, LADAKH_SEASONS, SISSU_DISTANCE, SISSU_ITINERARY, SOLANG_GUIDE, ZANSKAR_ENQUIRY, ZANSKAR_GUIDE, blogHref } from "../lib/destinationGrowth";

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

const sissuDayTrip = {
  slug: SISSU_ITINERARY,
  title: "Manali to Sissu via Atal Tunnel: A Winter Day Trip Plan",
  seoTitle: "Manali to Sissu via Atal Tunnel: A Winter Day Trip Plan",
  seoDesc: "Sissu is about 40 km from Manali. Plan your stops, check road and vehicle restrictions, and know when to switch to Solang or stay in town.",
  excerpt: "Plan a day through the Atal Tunnel to Sissu, with backup routes for snow, road restrictions and a late start from Manali.",
  directAnswer: "Sissu is about 40 km from Manali via the Atal Tunnel. Allow roughly 1–2 hours each way when the route is open, plus time for stops. Check access before you set out and decide where you'll turn back if conditions change.",
  coverImage: "/images/sissu-winter-road.jpg",
  coverImageAlt: "A road through snow-covered trees in Sissu, photographed from above",
  coverImageCredit: {
    author: "Navneet Sharma",
    source: "https://commons.wikimedia.org/wiki/File:Top_View_of_Sissu_,_Lahaul.jpg",
  },
  updatedAt: "2026-12-05T10:20:42Z",
  readTime: 4,
  content: [
    heading("Choose your day-trip plan"),
    list(
      "**Go to Sissu** if access is confirmed in both directions for your vehicle. Leave Manali in the morning, head straight through the tunnel and make Sissu village your main stop. Save Solang for the way back if you have enough daylight.",
      "**Stop at Solang Valley** if the tunnel route is restricted but the road to Solang is open. Pick one activity and ask at the counter what is running on the day. See the [Solang Valley guide](" + blogHref(SOLANG_GUIDE) + ") for ideas.",
      "**Spend the day in Manali** if the mountain roads are restricted or you've had a late start. Visit Hadimba Temple if paths are clear, then have lunch in Old Manali. Move the tunnel trip to another day if your schedule allows."
    ),
    heading("How Far Is Sissu From Manali, and How Long Does It Take?"),
    paragraph("The [Himachal Pradesh Forest Department](https://hpforest.gov.in/storage/files/1/pdf/Revised%20Master%20Plan%20Report%2017.09.2024.pdf#page=508) places Sissu about 40 km from Manali. The route runs from Manali through Palchan and the Atal Tunnel into the Chandra valley. Check the [distance and drive-time guide](" + blogHref(SISSU_DISTANCE) + ") for the route in more detail. Allow extra time at busy weekends and after fresh snow."),
    heading("Getting There: Your Options"),
    paragraph("A return taxi gives you room to change stops. Ask for the round-trip price, where the driver will wait and whether the fare changes if you turn back at Solang. If you take the bus, confirm the outbound service and the last usable return before boarding in Manali. Skip the waterfall walk if it would put your return at risk."),
    heading("What to Do Once You're in Sissu"),
    paragraph("Give yourself time for the village and a lunch stop. The [district tourism guide](https://hplahaulspiti.nic.in/tourist-places-in-lahaul/) describes views of Sissu Falls across the Chandra River. In icy conditions, use an open, designated viewing area or skip the falls. Keep stops short if you need to be back in Manali for an onward bus."),
    heading("An Important Safety Note"),
    paragraph("Check the [district road status](https://hplahaulspiti.nic.in/road-status/), the [district notices](https://hplahaulspiti.nic.in/notice_category/notifications/) and the [IMD Shimla forecast](https://mausam.imd.gov.in/shimla/) before leaving. Ask your driver or transport operator which vehicles are being allowed through and confirm both directions. Follow posted restrictions and police instructions around the tunnel portals. Use the [Manali winter packing guide](/blog/manali-in-winter-dec-feb-snow-temperature-and-what-to-pack) if you're planning a December to February trip."),
    heading("Do You Need a Permit?"),
    paragraph("Rohtang Pass and the Atal Tunnel are different routes. If your itinerary includes the pass, check the [Kullu district permit portal](https://rohtangpermits.nic.in/) separately. For Sissu via the tunnel, check the current district and police notices for vehicle or access restrictions on your travel date."),
    heading("Tips for a Smooth Day Trip"),
    paragraph("Carry warm layers, waterproof footwear and an offline map. Agree your turnaround time before leaving Manali and keep your evening flexible. If you want a tour with transport arranged, [compare Manali package dates and stops](" + MANALI_HUB + "). Ask which stops can be swapped if weather changes.")
  ],
};

const sissuDistanceGuide = {
  slug: SISSU_DISTANCE,
  title: "Manali to Sissu Distance and Drive Time",
  seoTitle: "Manali to Sissu Distance and Drive Time via the Atal Tunnel",
  seoDesc: "Sissu is about 40 km from Manali via the Atal Tunnel. Allow about 1–2 hours each way and check road access before setting out.",
  excerpt: "Sissu is about 40 km from Manali. See how to get there via the Atal Tunnel, how long to allow and where to check access.",
  directAnswer: "Sissu is about 40 km by road from Manali via the Atal Tunnel. Allow about 1–2 hours each way when the road is open. Your starting point, traffic and weather can change the drive time.",
  updatedAt: "2026-12-06T06:20:49Z",
  readTime: 3,
  tags: ["Manali", "Sissu", "Atal Tunnel"],
  content: [
    heading("Manali to Sissu route via the Atal Tunnel"),
    paragraph("From Manali, follow the road through Palchan to the Atal Tunnel's South Portal. After the North Portal, continue along the Chandra River to Sissu. The [Himachal Pradesh Forest Department](https://hpforest.gov.in/storage/files/1/pdf/Revised%20Master%20Plan%20Report%2017.09.2024.pdf#page=508) puts Sissu about 40 km from Manali. The [Prime Minister's Office](https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1660559&lang=2&reg=48) places the South Portal about 25 km from Manali and gives the tunnel length as 9.02 km."),
    heading("How much time to allow for the return drive"),
    paragraph("Budget roughly two to four hours for the round-trip drive in clear conditions, plus time for stops. Leave extra time on weekends, after snowfall and if you have an onward bus from Manali. For stops and a backup plan, see the [Sissu day-trip itinerary](" + blogHref(SISSU_ITINERARY) + ")."),
    heading("Getting to Sissu by taxi, bus or private car"),
    list(
      "**Taxi:** Ask for the round-trip fare, waiting time in Sissu and what you pay if the route closes and you have to turn back.",
      "**Bus:** Ask at the Manali bus stand or check [HRTC](https://online.hrtchp.com/) for a service that stops at Sissu. Confirm the last usable return and its pickup point before you leave Manali.",
      "**Private car:** Confirm the route is open for your vehicle in both directions. Follow posted signs and instructions at the tunnel."
    ),
    heading("What to check before leaving Manali"),
    paragraph("Check the [district road status](https://hplahaulspiti.nic.in/road-status/) and [district notices](https://hplahaulspiti.nic.in/notice_category/notifications/). On the day, ask your driver or the bus operator about the exact stretch to Sissu, both directions and any vehicle restrictions. If Sissu access is uncertain, check whether [Solang Valley](" + blogHref(SOLANG_GUIDE) + ") is accessible or spend the day in Manali."),
    paragraph("To arrange stays and transport together, [compare Manali tour packages](" + MANALI_HUB + ") and confirm whether your departure includes Sissu."),
  ],
  faqs: [
    {
      q: "How far is Sissu from Manali by road?",
      a: "Sissu is about 40 km from Manali via the Atal Tunnel. Allow roughly one to two hours each way when the road is open, and more time in traffic or wintry conditions.",
    },
    {
      q: "What is the Sissu to Manali distance?",
      a: "The return via the Atal Tunnel is about 40 km as well. Confirm the route is open for the return and leave a buffer before an onward bus.",
    },
    {
      q: "Do I go over Rohtang Pass to reach Sissu?",
      a: "The route described here goes through the Atal Tunnel. If you also plan to visit Rohtang Pass, check the pass access and permit rules separately.",
    },
  ],
};

const guideRevisions = new Map(
  [manaliWinterGuide, sissuDayTrip, sissuDistanceGuide].map((guide) => [guide.slug, guide])
);

export function withPublishedGuides(blogs) {
  const existingSlugs = new Set(blogs.map(({ slug }) => slug));
  const revisedBlogs = blogs.map((blog) => {
    const revision = guideRevisions.get(blog.slug);
    if (!revision) return blog;

    // Let later changes published in Sanity take precedence over this revision.
    const lastUpdated = Date.parse(blog._updatedAt || blog.updatedAt);
    if (lastUpdated > Date.parse(revision.updatedAt)) return blog;

    return { ...blog, ...revision };
  });
  return [...guides.filter(({ slug }) => !existingSlugs.has(slug)), ...revisedBlogs];
}

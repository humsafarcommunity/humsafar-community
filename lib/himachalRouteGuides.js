import { blogHref } from "./destinationGrowth";

export const CHANDIGARH_SHIMLA_GUIDE = "chandigarh-to-shimla-distance-route-bus-train";
export const CHANDIGARH_MANALI_GUIDE = "chandigarh-to-manali-distance-route";

const shimlaSections = {
  road: "chandigarh-to-shimla-route-by-road",
  compare: "compare-the-travel-options",
  bus: "chandigarh-to-shimla-by-bus",
  train: "chandigarh-to-shimla-by-train",
  choose: "which-option-should-you-choose",
  checklist: "before-you-leave-a-quick-checklist",
};

const shimlaOptions = [
  "| Option | How it works | What to check |",
  "| --- | --- | --- |",
  "| Car or taxi | Drive via Kalka and Solan. Shimla District estimates about 3½ hours from Chandigarh. | Road conditions, drop-off and parking |",
  "| Direct bus | Board at the terminal on your ticket. The district’s estimate is about 4 hours. | Current terminal, fare, departure and arrival stand |",
  "| Train via Kalka | Travel to Kalka and change to the narrow-gauge Shimla train. Allow about 6 hours for the train leg from Kalka. | Both timetables and time for the transfer |",
].join("\n");

const manaliRoutes = [
  "| Journey | Approximate road distance | Planning note |",
  "| --- | --- | --- |",
  "| Chandigarh to Manali | 300–310 km | Allow a full travel day and check road conditions between Mandi and Kullu. |",
  `| [Chandigarh to Shimla](${blogHref(CHANDIGARH_SHIMLA_GUIDE)}) | About 120 km | Drive or take a direct bus, or change trains at Kalka. |`,
  `| [Delhi to Shimla](${blogHref("delhi-to-shimla-distance-route-bus-train")}) | About 370 km | Compare direct road travel with a train connection via Kalka. |`,
].join("\n");

export function prepareHimachalRouteContent(slug, content) {
  if (slug !== CHANDIGARH_SHIMLA_GUIDE && slug !== CHANDIGARH_MANALI_GUIDE) return content;

  return content.map((block) => {
    if (block?.type !== "para" || typeof block.text !== "string") return block;

    if (slug === CHANDIGARH_SHIMLA_GUIDE) {
      const text = block.text.startsWith("OptionHow it worksBest forCheck before booking")
        ? shimlaOptions
        : block.text.replace(/\]\(#(road|compare|bus|train|choose|checklist)\)/g, (_, section) => `](#${shimlaSections[section]})`);
      return { ...block, text };
    }

    const text = block.text.startsWith("JourneyApproximate road distancePlanning note")
      ? manaliRoutes
      : block.text.replace(/\b115 km\b/g, "120 km");
    return { ...block, text };
  });
}

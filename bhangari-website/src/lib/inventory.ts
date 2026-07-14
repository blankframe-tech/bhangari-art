import type { VehicleKind } from "./projects";

export type InventoryItem = {
  slug: string;
  name: string;
  kind: VehicleKind;
  blurb: string;
  details: string[];
  hero: string;
};

const img = (file: string) => `/images/gallery/${file}`;

export const inventory: InventoryItem[] = [
  {
    slug: "piaggio-vespa-super-italy",
    name: "Piaggio Vespa Super — Italy Import",
    kind: "vespa",
    blurb:
      "A genuine Italian-import Vespa Super with the square-handle setup enthusiasts look for. Fully gone-through and ready to ride.",
    details: [
      "Genuine Italy-market Piaggio Vespa Super",
      "Square handle",
      "Engine and electrics serviced",
      "Papers in order",
    ],
    hero: img("561142700_790210557144173_7207363022710768551_n.jpg"),
  },
  {
    slug: "honda-benly-70",
    name: "Honda Benly 70",
    kind: "motorcycle",
    blurb:
      "A tidy, dependable Honda Benly 70 — the kind of classic commuter that just doesn't stop running.",
    details: [
      "Honda Benly 70, fully serviced",
      "Engine and carburetion checked",
      "Ready to ride away",
      "Papers in order",
    ],
    hero: img("598117978_833658809466014_2405492603455806123_n.jpg"),
  },
  {
    slug: "yamaha-rx100",
    name: "Yamaha RX100",
    kind: "motorcycle",
    blurb:
      "The one everyone asks about. A properly sorted RX100 in deep red, exactly as it should look.",
    details: [
      "Yamaha RX100",
      "Engine rebuilt and tuned",
      "Original badging and trim",
      "Papers in order",
    ],
    hero: img("545249872_758060267025869_4382570699987853410_n.jpg"),
  },
];

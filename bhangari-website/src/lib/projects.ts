export type VehicleKind = "vespa" | "motorcycle" | "car";
export type ProjectStatus = "completed" | "in-progress" | "sold";

export type Project = {
  slug: string;
  name: string;
  vehicle: string;
  kind: VehicleKind;
  year?: string;
  status: ProjectStatus;
  tagline: string;
  story: string[];
  scope: string[];
  hero: string;
  gallery: string[];
};

const img = (file: string) => `/images/gallery/${file}`;

export const projects: Project[] = [
  {
    slug: "aqua",
    name: "Aqua",
    vehicle: "Vespa Super",
    kind: "vespa",
    status: "completed",
    tagline: "A ground-up restomod finished in a deep, ocean-blue metallic.",
    story: [
      "Aqua came to the shop tired and mismatched — a donor frame, a mixed bag of parts, and paint that had given up years ago. Every panel was stripped back to bare metal, straightened by hand, and re-gapped before it ever saw primer.",
      "The colour took three attempts to get right. We wanted the kind of blue that changes with the light — bright and glassy at noon, deep and almost black under a streetlight. The engine was rebuilt to run clean and quiet, because a restomod that only looks good standing still isn't finished.",
    ],
    scope: [
      "Full strip-down & bare-metal bodywork",
      "Custom mixed metallic respray, clear-coat polished",
      "Engine rebuild & electrics gone through end to end",
      "New seals, cabling and switchgear",
      "Papers verified and transferred",
    ],
    hero: img("534770576_740417848790111_4175122073055552015_n.jpg"),
    gallery: [
      img("643739272_893513856813842_2282144749343733342_n.jpg"),
      img("643357693_893513893480505_8625813656541744394_n.jpg"),
    ],
  },
  {
    slug: "muddy",
    name: "Muddy",
    vehicle: "Bajaj Chetak",
    kind: "motorcycle",
    status: "completed",
    tagline: "A Chetak built to be ridden hard, rain or no rain.",
    story: [
      "Not every project in the shop is an Italian icon — some of Bangladesh's own favourites deserve the same care. This Chetak had spent a decade as a family workhorse before it landed with us, engine tired and bodywork dented from years of daily duty.",
      "We kept the character — the sage-grey finish, the utilitarian stance — and rebuilt what mattered: a reliable motor, honest brakes, and bodywork straight enough to still look sharp after another decade in Dhaka traffic.",
    ],
    scope: [
      "Engine & carburetion rebuild",
      "Panel repair and factory-matched respray",
      "Brake and suspension overhaul",
      "Full electrical check and rewire where needed",
    ],
    hero: img("605299947_842376801927548_894796695676391270_n.jpg"),
    gallery: [img("605441209_842376825260879_8184176964438133198_n.jpg")],
  },
  {
    slug: "athene",
    name: "Athene",
    vehicle: "Vespa Sprint Veloce",
    year: "1974",
    kind: "vespa",
    status: "completed",
    tagline: "A 1974 Sprint Veloce, restored to be looked at and driven.",
    story: [
      "Athene is one of ours we're proudest of — a genuine '74 Sprint Veloce, the kind of Vespa that doesn't come through the shop often. It's since made a screen appearance of its own, but the work started long before any camera showed up: patient bodywork, period-correct details, and a drivetrain rebuilt to actually be used, not just displayed.",
      "This is the philosophy behind everything we build — a restoration should survive being ridden. Museum pieces are for museums.",
    ],
    scope: [
      "Concours-level bodywork and respray",
      "Period-correct badging and trim",
      "Engine and gearbox rebuild",
      "Full documentation and legal transfer",
    ],
    hero: img("513077122_700850149413548_5691561785380214128_n.jpg"),
    gallery: [],
  },
  {
    slug: "panda",
    name: "PANDA",
    vehicle: "Honda cafe build",
    kind: "motorcycle",
    status: "sold",
    tagline: "A monochrome cafe-racer build that found a forever home.",
    story: [
      "PANDA started life as an ordinary commuter Honda before we stripped it down to essentials — trimmed bodywork, a reworked seat, black and silver everywhere else. No paint stickers, no clutter, just clean lines and a motor that was gone through top to bottom.",
      "It sold within days of the reveal, which happens more often than not with the builds we're proudest of.",
    ],
    scope: [
      "Bodywork trim & cafe-style resto-mod",
      "Engine rebuild and re-jetting",
      "New wiring loom and gauges",
      "Custom two-tone finish",
    ],
    hero: img("533530159_738392518992644_481263158202029982_n.jpg"),
    gallery: [],
  },
  {
    slug: "cookie",
    name: "Cookie",
    vehicle: "Vespa PX",
    kind: "vespa",
    status: "completed",
    tagline: "Warm maroon, showroom-finished, built to be spotted.",
    story: [
      "Cookie is a Vespa PX brought back in a deep, warm maroon that catches gold under showroom light. Every chrome piece was re-polished rather than replaced where it could be saved — part of keeping a machine's original character intact.",
      "It's the kind of finish that rewards a closer look: panel gaps you can run a finger along without catching, badges sitting flush, a stance that's exactly as the factory drew it.",
    ],
    scope: [
      "Bare-metal respray in custom maroon",
      "Chrome & trim restoration",
      "Engine and electrics serviced",
      "Interior re-trimmed",
    ],
    hero: img("586631896_821265527372009_2549012696339033749_n.jpg"),
    gallery: [
      img("586619427_821265617372000_2551304732013332965_n.jpg"),
      img("589125546_821265560705339_5702439160498792902_n.jpg"),
    ],
  },
  {
    slug: "shundori",
    name: "Shundori",
    vehicle: "Vespa PX",
    kind: "vespa",
    status: "completed",
    tagline: "Bengali for \"beautiful\" — a copper-orange PX that lives up to it.",
    story: [
      "Some builds get named for what they end up being, not what they started as. Shundori's copper-orange finish was mixed and sprayed in-house until it sat right next to natural light — the kind of colour that looks different every hour of the day.",
      "It now sits outside the shop on quieter afternoons, usually under a bougainvillea tree that drops flowers on the seat faster than we can brush them off.",
    ],
    scope: [
      "Full bodywork and custom respray",
      "Engine rebuild",
      "New seat & cabling",
      "Papers verified and transferred",
    ],
    hero: img("555513133_771915072307055_6465827419961928539_n.jpg"),
    gallery: [],
  },
  {
    slug: "zarathustra",
    name: "Zarathustra",
    vehicle: "Honda cafe-racer build",
    kind: "motorcycle",
    status: "completed",
    tagline: "A dark, stripped-back cafe build with nothing to spare.",
    story: [
      "Zarathustra is what happens when a builder is told to hold nothing back on attitude and nothing extra on the bodywork. Silver tank, black everything else, a headlight grille borrowed from an older era, and a stance that sits low and mean.",
      "Underneath the look is the same standard as everything else that leaves the shop: a rebuilt motor, checked electricals, and a ride that won't strand you halfway home.",
    ],
    scope: [
      "Stripped bodywork & custom cafe-racer build",
      "Engine rebuild and tuning",
      "Custom seat & headlight grille",
      "Full electrical overhaul",
    ],
    hero: img("518387019_712780851553811_654146587775608719_n.jpg"),
    gallery: [],
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);

export interface SkinDefinition {
  id: string;
  number: number;
  name: string;
  tagline: string;
  coreElements: string;
  mood: string;
  layout: string;
  isDark: boolean;
  accent: string;
  badge: string;
  posters?: string[];
}

export const SKINS: SkinDefinition[] = [
  {
    id: "bento-box",
    number: 1,
    name: "Bento Box",
    tagline: "Modular compartments & clean order",
    coreElements:
      "Rounded modular blocks, contrasting surfaces, bespoke design elements.",
    mood: "Organized, clean, crisp.",
    layout: "bento-grid",
    isDark: true,
    accent: "#5e43ff",
    badge: "01 · BENTO BOX",
  },
  {
    id: "rebus",
    number: 2,
    name: "Rebus",
    tagline: "Giant type, pictograms & cutout stickers",
    coreElements:
      "Pictograms, visual puns, transparent cutout stickers, giant mixed typography.",
    mood: "Witty, playful, intellectual.",
    layout: "rebus-poster",
    isDark: false,
    accent: "#e11d48",
    badge: "02 · REBUS",
  },
  {
    id: "scrapbook",
    number: 3,
    name: "Scrapbook",
    tagline: "Kraft paper, washi tape, Polaroids & cutouts",
    coreElements:
      "Paper textures, washi tape, Polaroid frames, torn edges, ransom-note cutouts, hand lettering.",
    mood: "Sentimental, warm, nostalgic.",
    layout: "scrapbook-collage",
    isDark: false,
    accent: "#d97706",
    badge: "03 · SCRAPBOOK",
  },
  {
    id: "ios16",
    number: 4,
    name: "iOS 16",
    tagline: "Dynamic Island, widgets, grouped tables & glass dock",
    coreElements:
      "Dynamic Island, squircle app icons, frosted widgets, inset grouped lists, segmented pickers.",
    mood: "Tactile, crisp, familiar. Inspired by Apple iOS 16 UI Kit.",
    layout: "ios16-springboard",
    isDark: false,
    accent: "#007aff",
    badge: "04 · iOS 16",
  },
];

export const DEFAULT_SKIN = SKINS[0];

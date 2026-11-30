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
];

export const DEFAULT_SKIN = SKINS[0];

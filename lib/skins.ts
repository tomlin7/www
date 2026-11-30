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
    tagline: "Rounded modular compartments, rich visuals & clean order",
    coreElements:
      "Rounded modular blocks, subtle shadows, icons with labels, micro-animations, neutral palettes.",
    mood: "Organized, friendly, clean. Ideal for dashboards, portfolios, or productivity tools.",
    layout: "bento-grid",
    isDark: true,
    accent: "#6366f1",
    badge: "BENTO UI · 01",
    posters: [
      "/bento/device-cylinder.jpg",
      "/bento/device-handheld.jpg",
    ],
  },
];

export const DEFAULT_SKIN = SKINS[0];

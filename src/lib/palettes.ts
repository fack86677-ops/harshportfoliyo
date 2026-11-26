export interface TubePalette {
  id: string;
  name: string;
  colors: [string, string, string];
  lightsColors: [string, string, string, string];
}

export const DEFAULT_TUBE_PALETTE: TubePalette = {
  id: 'cyber-orchid',
  name: 'Cyber Orchid',
  colors: ['#f967fb', '#53bc28', '#6958d5'],
  lightsColors: ['#83f36e', '#fe8a2e', '#ff008a', '#60aed5'],
};

export const CURATED_PALETTES: TubePalette[] = [
  DEFAULT_TUBE_PALETTE,
  {
    id: 'arctic-pulse',
    name: 'Arctic Pulse',
    colors: ['#38bdf8', '#818cf8', '#2dd4bf'],
    lightsColors: ['#00f5d4', '#3b82f6', '#a855f7', '#22d3ee'],
  },
  {
    id: 'solar-flare',
    name: 'Solar Flare',
    colors: ['#fb7185', '#f59e0b', '#ec4899'],
    lightsColors: ['#ffbe0b', '#fb5607', '#ff006e', '#fde047'],
  },
  {
    id: 'ultraviolet',
    name: 'Ultraviolet',
    colors: ['#c084fc', '#f472b6', '#60a5fa'],
    lightsColors: ['#a855f7', '#ec4899', '#38bdf8', '#e879f9'],
  },
];

/** Convert HSL (h: 0-360, s: 0-100, l: 0-100) to a 6-digit hex color string. */
function hslToHex(h: number, s: number, l: number): string {
  const sNorm = s / 100;
  const lNorm = l / 100;
  const c = (1 - Math.abs(2 * lNorm - 1)) * sNorm;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = lNorm - c / 2;

  let r = 0;
  let g = 0;
  let b = 0;

  if (h < 60) {
    r = c;
    g = x;
  } else if (h < 120) {
    r = x;
    g = c;
  } else if (h < 180) {
    g = c;
    b = x;
  } else if (h < 240) {
    g = x;
    b = c;
  } else if (h < 300) {
    r = x;
    b = c;
  } else {
    r = c;
    b = x;
  }

  const toHex = (channel: number) =>
    Math.round((channel + m) * 255)
      .toString(16)
      .padStart(2, '0');

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/** Generate vivid, high-contrast neon colors for tubes and lights. */
export function createRandomPalette(): TubePalette {
  const baseHue = Math.floor(Math.random() * 360);
  const hueStep = 55 + Math.floor(Math.random() * 75);

  const colors: [string, string, string] = [
    hslToHex(baseHue % 360, 92, 62),
    hslToHex((baseHue + hueStep) % 360, 88, 56),
    hslToHex((baseHue + hueStep * 2) % 360, 90, 60),
  ];

  const lightsColors: [string, string, string, string] = [
    hslToHex((baseHue + 20) % 360, 95, 65),
    hslToHex((baseHue + hueStep + 35) % 360, 95, 62),
    hslToHex((baseHue + hueStep * 2 + 25) % 360, 95, 60),
    hslToHex((baseHue + 210) % 360, 90, 64),
  ];

  return {
    id: 'custom',
    name: 'Randomized',
    colors,
    lightsColors,
  };
}

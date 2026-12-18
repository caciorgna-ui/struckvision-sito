// Tavola di lavoro Impresoft: 21 animazioni disposte in colonne sfalsate, come su un tavolo di lavoro
export const TAVOLA = [
  ["01", "Amaltia", "#1f1f1f"], ["02", "Amaltia", "#c8c8c8"], ["03", "Amaltia", "#e5e5e5"], ["04", "Amaltia", "#1f1f1f"], ["05", "Amaltia", "#2b2b2b"],
  ["06", "Engage Studio", "#141414"], ["07", "Engage Studio", "#1f1f1f"], ["08", "Engage Studio", "#c8c8c8"],
  ["09", "Mainsim", "#e5e5e5"], ["10", "Mainsim", "#1f1f1f"], ["11", "Mainsim", "#c8c8c8"], ["12", "Mainsim", "#141414"], ["13", "Mainsim", "#1f1f1f"],
  ["14", "Mainsim", "#2b2b2b"], ["15", "Mainsim", "#141414"], ["16", "Mainsim", "#d6d6d6"], ["17", "Mainsim", "#c8c8c8"], ["18", "Mainsim", "#141414"],
  ["19", "Mainsim", "#1f1f1f"], ["20", "Mainsim", "#c8c8c8"], ["21", "Impresoft", "#141414"],
] as const;

export type Spot = { n: string; prod: string; bg: string; x: number; y: number; w: number; h: number };

// colonne con partenze diverse; ogni scheda: etichetta (22px) + video 3:4 + spazio
export function tavola(width: number, cols: number, gap: number, offs: number[], pad: number) {
  const w = Math.floor((width - pad * 2 - gap * (cols - 1)) / cols), h = Math.round(w * 4 / 3), step = 22 + h + gap * 1.6;
  const spots: Spot[] = TAVOLA.map(([n, prod, bg], i) => {
    const c = i % cols, r = Math.floor(i / cols);
    return { n, prod, bg, x: pad + c * (w + gap), y: pad + offs[c % offs.length] + r * step, w, h };
  });
  const height = Math.max(...spots.map((s) => s.y + 22 + s.h)) + pad;
  return { spots, height };
}

// Impresoft: le animazioni impaginate come le altre pagine progetto, alternando formati
// (16:9 per le scene larghe, 3:4 per quelle raccolte, una grande 16:9 con didascalia a lato).
const BG: Record<string, string> = { "01": "#1f1f1f", "02": "#c8c8c8", "03": "#e5e5e5", "05": "#2b2b2b", "06": "#141414", "08": "#c8c8c8", "09": "#e5e5e5", "10": "#1f1f1f", "12": "#141414", "15": "#141414", "17": "#c8c8c8", "19": "#1f1f1f" };
const PROD = (n: number) => (n <= 5 ? "Amaltia" : n <= 8 ? "Engage Studio" : n <= 20 ? "Mainsim" : "Impresoft");
const WIDE = ["04", "07", "11", "13", "14", "16", "18", "20", "21"], TALL = ["01", "02", "03", "05", "06", "08", "09", "10", "12", "15", "17", "19"];
const PATTERN = ["A", "B", "C", "B", "A", "B", "C", "A", "B", "C"] as const;

export type Clip = { n: string; num: string; prod: string; src: string; hover: string; poster: string; bg: string; x: number; y: number; w: number; h: number };
export type Mark = { x: number; y: number; w?: number };
export type Side = { x: number; y: number; w: number; t: string; s: string };
export type Board = { clips: Clip[]; rules: Mark[]; ticks: Mark[]; sides: Side[]; height: number };

const clip = (n: string, wide: boolean, num: number, x: number, y: number, w: number, h: number): Clip => ({
  n, num: String(num).padStart(2, "0"), prod: PROD(+n), x, y, w, h, bg: wide ? "#1f1f1f" : BG[n],
  src: `/video/impresoft/${wide ? "w/" : ""}${n}.mp4`, hover: `/video/impresoft/${wide ? "w/" : ""}${n}_hover.mp4`, poster: `/video/impresoft/${wide ? "w/" : ""}p/${n}.jpg` });

export function board(mobile: boolean): Board {
  const b: Board = { clips: [], rules: [], ticks: [], sides: [], height: 0 };
  let wi = 0, ti = 0, k = 1, y = 0;
  const L = mobile ? 24 : 24, RW = mobile ? 672 : 1392;
  const row = (h: number, ticks: number[]) => { b.rules.push({ x: L, y, w: RW }); ticks.forEach((t) => b.ticks.push({ x: L + t, y })); const y0 = y + 26; y += h; return y0; };
  for (const p of PATTERN) {
    if (!mobile) {
      if (p === "A") { const y0 = row(26 + 387 + 40, [0, 696]); [28, 724].forEach((x) => b.clips.push(clip(WIDE[wi++], true, k++, x, y0, 688, 387))); }
      if (p === "B") { const y0 = row(26 + 453 + 40, [0, 348, 696, 1044]); const first = k;
        [28, 376, 724].forEach((x) => b.clips.push(clip(TALL[ti++], false, k++, x, y0, 340, 453)));
        b.sides.push({ x: 1076, y: y0 - 20, w: 310, t: [...new Set(b.clips.slice(-3).map((c) => c.prod))].join(" · "), s: `${String(first).padStart(2, "0")}—${String(k - 1).padStart(2, "0")}` }); }
      if (p === "C") { const y0 = row(26 + 583 + 40, [0, 1044]); const c = clip(WIDE[wi++], true, k++, 28, y0, 1036, 583); b.clips.push(c);
        b.sides.push({ x: 1076, y: y0 - 20, w: 310, t: c.prod, s: c.num }); }
    } else {
      if (p === "A") for (let j = 0; j < 2; j++) { const y0 = row(26 + 373 + 32, [0]); b.clips.push(clip(WIDE[wi++], true, k++, L + 4, y0, 664, 373)); }
      if (p === "B") { let y0 = row(26 + 437 + 32, [0, 336]); [L + 4, L + 340].forEach((x) => b.clips.push(clip(TALL[ti++], false, k++, x, y0, 328, 437)));
        y0 = row(26 + 437 + 32, [0, 168]); const c = clip(TALL[ti++], false, k++, L + 172, y0, 328, 437); b.clips.push(c);
        b.sides.push({ x: L + 4, y: y0 - 20, w: 156, t: c.prod, s: c.num }); }
      if (p === "C") { const y0 = row(26 + 373 + 32, [0]); b.clips.push(clip(WIDE[wi++], true, k++, L + 4, y0, 664, 373)); }
    }
  }
  b.rules.push({ x: L, y, w: RW }); b.height = y + 1;
  return b;
}

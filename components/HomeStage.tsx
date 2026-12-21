"use client";
import { useEffect, useRef } from "react";
import Network from "./Network";
import type { Lang } from "@/lib/i18n";

// Scena iniziale della home (da computer). Il blocco è alto 3 schermate e la scena resta ferma mentre si scrolla:
//  0 → 1 schermata: l'animazione a frame (logo → personaggio) avanza con lo scroll; in basso si vede la prima riga
//                   del grafico, con frecce verso il basso al posto dei pallini (invitano a scrollare);
//  1 → 2: l'animazione sale e svanisce, il grafico sale e si rimpicciolisce fino a stare tutto nello schermo,
//         le frecce tornano pallini;
//  2 → 3: il grafico si ingrandisce di nuovo mentre esce e arriva il footer.
// L'animazione è centrata sullo schermo: i frame non hanno il soggetto al centro, quindi si compensa frame per frame.
// Sul telefono: animazione che avanza con lo scroll e grafico sotto, senza scena.
export const ANIM_FRAMES = 52;
// centro del disegno in ogni frame (frazione del lato, rispetto al centro), già smussato
const CEN = [[-0.008, -0.124], [-0.008, -0.123], [-0.008, -0.123], [-0.008, -0.124], [-0.008, -0.124], [-0.008, -0.122], [-0.008, -0.121], [-0.008, -0.122], [-0.008, -0.122], [-0.008, -0.122], [-0.008, -0.122], [-0.008, -0.122], [-0.008, -0.122], [-0.008, -0.122], [-0.008, -0.122], [-0.009, -0.122], [-0.009, -0.122], [-0.009, -0.122], [-0.009, -0.122], [-0.009, -0.122], [-0.008, -0.122], [-0.009, -0.122], [-0.009, -0.122], [-0.011, -0.122], [-0.011, -0.122], [-0.012, -0.122], [-0.013, -0.121], [-0.013, -0.12], [-0.011, -0.118], [-0.009, -0.115], [-0.004, -0.11], [0.002, -0.103], [0.012, -0.093], [0.023, -0.08], [0.037, -0.066], [0.05, -0.053], [0.062, -0.041], [0.071, -0.03], [0.078, -0.019], [0.079, -0.011], [0.076, -0.005], [0.069, 0.001], [0.06, 0.007], [0.051, 0.015], [0.044, 0.021], [0.037, 0.027], [0.032, 0.031], [0.028, 0.034], [0.026, 0.036], [0.024, 0.037], [0.023, 0.037], [0.022, 0.037]];
const COLS = Array.from({ length: 9 }, (_, i) => 24 + i * 174); // colonne dei pallini del grafico (prima riga a y 40)
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function HomeStage({ lang }: { lang: Lang }) {
  const stage = useRef<HTMLDivElement>(null), cvw = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null), g = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ST = stage.current!, CW = cvw.current!, C = cv.current!, G = g.current!, ctx = C.getContext("2d")!, H = document.documentElement;
    const imgs: (HTMLImageElement | null)[] = Array(ANIM_FRAMES).fill(null);
    let dirty = true, alive = true, raf = 0, lastKey = "";
    const load = (i: number) => new Promise<void>((res) => {
      const im = new Image(); im.decoding = "async"; im.src = `/anim/${String(i).padStart(2, "0")}.webp`;
      im.onload = () => { imgs[i] = im; dirty = true; res(); }; im.onerror = () => res();
    });
    load(0).then(async () => { for (let i = 1; i < ANIM_FRAMES && alive; i += 6) await Promise.all(Array.from({ length: 6 }, (_, k) => (i + k < ANIM_FRAMES ? load(i + k) : Promise.resolve()))); });
    const near = (i: number) => { for (let k = 0; k < ANIM_FRAMES; k++) { if (imgs[i - k]) return imgs[i - k]; if (imgs[i + k]) return imgs[i + k]; } return null; };
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const ph = H.classList.contains("ph"), vh = window.innerHeight, z = parseFloat(getComputedStyle(H).getPropertyValue("--z")) || 1;
      const VH = vh / z; // altezza dello schermo in px del layout
      const u = Math.max(0, -ST.getBoundingClientRect().top / vh); // schermate scrollate dentro la scena
      // telefono: l'animazione occupa le prime 2 schermate (ferma al centro nella prima), niente scena
      const p = clamp(u), t = ph ? 0 : clamp(u - 1), x = ph ? 0 : clamp(u - 2), et = ease(t), ex = ease(x);
      const f = p * (ANIM_FRAMES - 1), i = Math.floor(f), w = f - i;
      // canvas
      const r = C.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1), cw = Math.round(r.width * d), ch = Math.round(r.height * d);
      if (C.width !== cw || C.height !== ch) { C.width = cw; C.height = ch; dirty = true; }
      const key = `${f.toFixed(3)}|${cw}`;
      if (dirty || key !== lastKey) {
        dirty = false; lastKey = key;
        ctx.globalAlpha = 1; ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, cw, ch);
        const a = imgs[i] || near(i); if (a) ctx.drawImage(a, 0, 0, cw, ch);
        const b = w > 0.01 ? imgs[i + 1] : null; if (b) { ctx.globalAlpha = w; ctx.drawImage(b, 0, 0, cw, ch); ctx.globalAlpha = 1; }
      }
      // centratura del soggetto + uscita verso l'alto
      const c0 = CEN[i], c1 = CEN[Math.min(ANIM_FRAMES - 1, i + 1)], cx = c0[0] + (c1[0] - c0[0]) * w, cy = c0[1] + (c1[1] - c0[1]) * w;
      const side = CW.offsetWidth;
      CW.style.transform = `translate(0px, ${-cy * side - et * VH * 0.45}px)`; // solo verticale: niente spostamenti a destra e sinistra
      void cx;
      CW.style.opacity = String(1 - clamp(t * 1.6));
      if (ph) { G.style.transform = ""; G.style.removeProperty("--arw"); return; }
      // grafico: da "sbirciata" in basso a dimensione piena → al centro, rimpicciolito per starci tutto → di nuovo più grande in uscita
      const nz = Math.min(1, (VH - 104) / 1100);
      const yPeek = VH - 28 - 52 - 40;                   // prima riga di pallini appena sopra la barra verde
      const cyFit = 64 + (VH - 104) / 2;                 // centro dello spazio tra header e barra
      let S = 1 + (nz - 1) * et, Y = yPeek + (cyFit - 550 * nz - yPeek) * et;
      if (x > 0) { S = nz + (Math.min(1, nz * 1.35) - nz) * ex; Y = cyFit - 550 * S; }
      G.style.transform = `translate3d(0, ${Y}px, 0) scale(${S})`;
      G.style.setProperty("--arw", String(1 - clamp(t / 0.3))); // frecce → pallini nel primo tratto della salita
    };
    raf = requestAnimationFrame(frame);
    return () => { alive = false; cancelAnimationFrame(raf); };
  }, []);
  return (<div id="h-stage" className="h-stage" ref={stage}>
    <div className="h-st">
      <div className="h-cvw"><div className="h-cv" ref={cvw}><canvas ref={cv} aria-label="Struck Vision" /></div></div>
      <div id="h-net" className="h-g net-wrap" ref={g}>
        <Network lang={lang} />
        <svg className="h-arrows" width={1440} height={80} aria-hidden>
          {COLS.map((cx) => <g key={cx} transform={`translate(${cx} 40)`}><g className="h-arw"><path d="M0 -5V5M-3 2L0 5L3 2" /></g></g>)}
        </svg>
      </div>
    </div>
  </div>);
}

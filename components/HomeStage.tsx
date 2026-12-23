"use client";
import { useEffect, useRef, useState } from "react";
import Network from "./Network";
import type { Lang } from "@/lib/i18n";

// Scena iniziale della home (computer, tablet e telefono). Il blocco è alto 3 schermate e la scena resta ferma mentre si scrolla:
//  0 → 1 schermata: l'animazione a frame (logo → personaggio) avanza con lo scroll, da sola al centro dello schermo;
//  1 → 2: l'animazione sale e svanisce, il grafico entra dal basso e si rimpicciolisce fino a stare tutto nello schermo;
//  2 → 3: il grafico si ingrandisce di nuovo mentre esce e arriva il footer.
// I frame non hanno il soggetto al centro: si compensa in verticale, frame per frame.
export const ANIM_FRAMES = 52;
// centro del disegno in ogni frame (frazione del lato, rispetto al centro), già smussato
const CEN = [[-0.008, -0.124], [-0.008, -0.123], [-0.008, -0.123], [-0.008, -0.124], [-0.008, -0.124], [-0.008, -0.122], [-0.008, -0.121], [-0.008, -0.122], [-0.008, -0.122], [-0.008, -0.122], [-0.008, -0.122], [-0.008, -0.122], [-0.008, -0.122], [-0.008, -0.122], [-0.008, -0.122], [-0.009, -0.122], [-0.009, -0.122], [-0.009, -0.122], [-0.009, -0.122], [-0.009, -0.122], [-0.008, -0.122], [-0.009, -0.122], [-0.009, -0.122], [-0.011, -0.122], [-0.011, -0.122], [-0.012, -0.122], [-0.013, -0.121], [-0.013, -0.12], [-0.011, -0.118], [-0.009, -0.115], [-0.004, -0.11], [0.002, -0.103], [0.012, -0.093], [0.023, -0.08], [0.037, -0.066], [0.05, -0.053], [0.062, -0.041], [0.071, -0.03], [0.078, -0.019], [0.079, -0.011], [0.076, -0.005], [0.069, 0.001], [0.06, 0.007], [0.051, 0.015], [0.044, 0.021], [0.037, 0.027], [0.032, 0.031], [0.028, 0.034], [0.026, 0.036], [0.024, 0.037], [0.023, 0.037], [0.022, 0.037]];
// ingombro reale dei nodi nello schema 1440×1100 (misurato sul sito, compresi i nodi aperti): y 114–1006, x fino a 662 px dal centro
const CONTENT_H = 892 + 70, CONTENT_CY = 560, CONTENT_R = 700; // margini già pensati per gli elementi ingranditi (EK)
const EK = 1.25; // dimensione dei singoli elementi dello schema da computer
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function HomeStage({ lang }: { lang: Lang }) {
  const [kx, setKx] = useState(1), kxRef = useRef(1);
  const stage = useRef<HTMLDivElement>(null), sc = useRef<HTMLDivElement>(null), cvw = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null), g = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ST = stage.current!, SC = sc.current!, CW = cvw.current!, C = cv.current!, G = g.current!, ctx = C.getContext("2d")!, H = document.documentElement;
    const imgs: (HTMLImageElement | null)[] = Array(ANIM_FRAMES).fill(null);
    let dirty = true, alive = true, raf = 0, lastKey = "", netOpen: boolean | null = null;
    window.dispatchEvent(new CustomEvent("sv-net", { detail: false })); // la scena comanda apertura e chiusura del grafico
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
      const p = clamp(u), t = clamp(u - 1), x = clamp(u - 2), et = ease(t), ex = ease(x);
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
      // grafico: entra dal basso a dimensione piena → al centro, rimpicciolito per starci tutto → di nuovo più grande in uscita
      const gw = G.offsetWidth || 1440, gh = G.offsetHeight || 1100, top = ph ? 96 : 64, bot = 40;
      // da computer si adatta ai soli nodi (non a tutto il riquadro dei pallini): più grande; sul telefono a tutto lo schema
      const nh = ph ? gh : CONTENT_H, cc = ph ? gh / 2 : CONTENT_CY;
      const S0 = Math.min(ph ? 1 : 1.1, (VH - top - bot) / nh); // scala per vederlo tutto
      const cyFit = top + (VH - top - bot) / 2;           // centro dello spazio tra header e barra
      if (!ph) { const k = Math.max(1, Math.min(1.3, 680 / (CONTENT_R * S0))); if (Math.abs(k - kxRef.current) > 0.01) { kxRef.current = k; setKx(k); } }
      let S = 1 + (S0 - 1) * et, Y = VH + (cyFit - cc * S0 - VH) * et;
      if (x > 0) { S = S0 + (Math.min(1.25, S0 * 1.35) - S0) * ex; Y = cyFit - cc * S; }
      G.style.transformOrigin = `${gw / 2}px 0`;
      G.style.transform = `translate3d(0, ${Y}px, 0) scale(${S})`;
      // il grafico si apre quando arriva al centro e si richiude quando esce (in entrambe le direzioni)
      const open = u > 1.55 && u < 2.45;
      if (open !== netOpen) { netOpen = open; window.dispatchEvent(new CustomEvent("sv-net", { detail: open })); }
      SC.style.opacity = String(1 - clamp((u - 1) / 0.25)); // "Scroll ↓" resta per tutta l'animazione e svanisce quando sale il grafico
    };
    raf = requestAnimationFrame(frame);
    return () => { alive = false; cancelAnimationFrame(raf); };
  }, []);
  return (<div id="h-stage" className="h-stage" ref={stage}>
    <div className="h-st">
      <div className="h-cvw"><div className="h-cv" ref={cvw}><canvas ref={cv} aria-label="Struck Vision" /></div></div>
      <div className="h-scroll t16m" ref={sc}>Scroll ↓</div>
      <div id="h-net" className="h-g" ref={g}>
        <Network lang={lang} kx={kx} ek={EK} />
      </div>
    </div>
  </div>);
}

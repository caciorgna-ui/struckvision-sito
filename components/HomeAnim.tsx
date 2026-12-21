"use client";
import { useEffect, useRef } from "react";

// Animazione iniziale della home guidata dallo scroll: 52 frame (public/anim/00–51.webp) dal logo al personaggio.
// Il blocco è alto 2 schermate: nella prima l'animazione resta ferma al centro e i frame avanzano con lo scroll,
// nella seconda scorre via mentre entra il grafico. Tra un frame e l'altro c'è una dissolvenza, così il movimento è fluido.
export const ANIM_FRAMES = 52;

export default function HomeAnim() {
  const wrap = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const W = wrap.current!, C = cv.current!, ctx = C.getContext("2d")!;
    const imgs: (HTMLImageElement | null)[] = Array(ANIM_FRAMES).fill(null);
    const load = (i: number) => new Promise<void>((res) => {
      const im = new Image(); im.decoding = "async"; im.src = `/anim/${String(i).padStart(2, "0")}.webp`;
      im.onload = () => { imgs[i] = im; res(); dirty = true; }; im.onerror = () => res();
    });
    let dirty = true, raf = 0, last = -1, alive = true;
    // prima il primo frame (quello che si vede all'apertura), poi tutti gli altri in ordine
    load(0).then(async () => { for (let i = 1; i < ANIM_FRAMES && alive; i += 6) await Promise.all(Array.from({ length: 6 }, (_, k) => i + k < ANIM_FRAMES ? load(i + k) : Promise.resolve())); });
    const size = () => {
      const r = C.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.round(r.width * d), h = Math.round(r.height * d);
      if (C.width !== w || C.height !== h) { C.width = w; C.height = h; dirty = true; }
    };
    const near = (i: number) => { for (let k = 0; k < ANIM_FRAMES; k++) { if (imgs[i - k]) return imgs[i - k]; if (imgs[i + k]) return imgs[i + k]; } return null; };
    const draw = () => {
      raf = requestAnimationFrame(draw);
      const r = W.getBoundingClientRect(), span = r.height / 2; // prima metà del blocco = animazione
      const p = Math.max(0, Math.min(1, -r.top / span)), f = p * (ANIM_FRAMES - 1);
      if (!dirty && f === last) return; dirty = false; last = f;
      const i = Math.floor(f), t = f - i;
      ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, C.width, C.height);
      const a = imgs[i] || near(i); if (a) { ctx.globalAlpha = 1; ctx.drawImage(a, 0, 0, C.width, C.height); }
      const b = t > 0.01 ? imgs[i + 1] : null; if (b) { ctx.globalAlpha = t; ctx.drawImage(b, 0, 0, C.width, C.height); ctx.globalAlpha = 1; }
    };
    size(); raf = requestAnimationFrame(draw);
    const ro = new ResizeObserver(size); ro.observe(C);
    return () => { alive = false; cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);
  return (<div id="h-anim" className="h-anim" ref={wrap}>
    <div className="h-anim-st"><canvas ref={cv} aria-label="Struck Vision" /></div>
  </div>);
}

"use client";
import { useEffect, useRef } from "react";
// Componente Figma "V9 / Anello foto random": 11 foto che passano da uno slot al successivo ogni 1.6 s
const SLOTS = [[694,143,52,35],[850,158,64,96],[955,275,76,110],[988,448,58,87],[912,587,70,105],[779,689,52,78],[603,680,64,96],[455,585,76,110],[394,448,58,87],[412,277,70,105],[532,167,52,78]];
const C = SLOTS.map(([x, y, w, h]) => [x + w / 2, y + h / 2]);
export default function Ring({ imgs }: { imgs: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  // solo le foto caricate (niente ripetizioni), distribuite in modo uniforme sugli 11 slot
  const n = Math.min(imgs.length, SLOTS.length), slot = (j: number) => Math.round((j * SLOTS.length) / n) % SLOTS.length;
  useEffect(() => {
    const els = Array.from(ref.current!.querySelectorAll<HTMLElement>(".ft")); let raf = 0; const t0 = performance.now();
    const ease = (t: number) => (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
    const tick = (now: number) => { const s = Math.max(0, now - t0) / 1600, k = Math.floor(s), f = ease(s - k);
      els.forEach((el, j) => { const i = slot(j); const a = C[(i + k) % 11], b = C[(i + k + 1) % 11]; const [, , w, h] = SLOTS[i];
        el.style.transform = `translate(${a[0] + (b[0] - a[0]) * f - w / 2}px, ${a[1] + (b[1] - a[1]) * f - h / 2}px)`; });
      raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [n]);
  // un elemento dell'anello può essere anche un video (.mp4): parte da solo, muto e in loop
  return (<div ref={ref}>{imgs.slice(0, n).map((u, j) => { const [, , w, h] = SLOTS[slot(j)]; const v = u?.endsWith(".mp4");
    return <div key={j} className="ft" style={{ left: 0, top: 0, width: w, height: h, backgroundImage: u && !v ? `url(${u})` : undefined, overflow: "hidden" }}>
      {v && <video src={u} muted loop autoPlay playsInline preload="auto" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />}</div>; })}</div>);
}

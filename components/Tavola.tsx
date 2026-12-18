"use client";
import { useEffect, useRef } from "react";
import type { Spot } from "@/lib/tavola";

// Tavola di lavoro: le animazioni partono quando entrano nello schermo.
// Passando sopra (o toccando su telefono) compare la versione con gli accenti giallo Struck, sincronizzata.
export default function Tavola({ spots, height, width }: { spots: Spot[]; height: number; width: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current!; const vids = [...root.querySelectorAll<HTMLVideoElement>("video.b")];
    const io = new IntersectionObserver((es) => es.forEach((e) => { const v = e.target as HTMLVideoElement; if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }), { rootMargin: "200px" });
    vids.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);
  const on = (el: HTMLElement, show: boolean) => {
    const b = el.querySelector<HTMLVideoElement>("video.b")!, h = el.querySelector<HTMLVideoElement>("video.h")!;
    if (show) { if (!h.src) h.src = h.dataset.src!; h.currentTime = b.currentTime; h.play().catch(() => {}); el.classList.add("on"); }
    else { el.classList.remove("on"); setTimeout(() => { if (!el.classList.contains("on")) h.pause(); }, 600); }
  };
  return (
    <div ref={ref} className="tavola" style={{ width, height }}>
      {spots.map((s) => (
        <div key={s.n} className="tv" style={{ left: s.x, top: s.y, width: s.w }}
          onMouseEnter={(e) => on(e.currentTarget, true)} onMouseLeave={(e) => on(e.currentTarget, false)}
          onClick={(e) => { if (window.matchMedia("(hover: none)").matches) on(e.currentTarget, !e.currentTarget.classList.contains("on")); }}>
          <div className="tv-l m10"><b>{s.n}</b><span>{s.prod.toUpperCase()}</span></div>
          <div className="tv-v" style={{ height: s.h, background: s.bg }}>
            <video className="b" src={`/video/impresoft/${s.n}.mp4`} poster={`/video/impresoft/p/${s.n}.jpg`} muted loop playsInline preload="none"
              onTimeUpdate={(e) => { const h = e.currentTarget.nextElementSibling as HTMLVideoElement; if (h.src && Math.abs(h.currentTime - e.currentTarget.currentTime) > 0.1) h.currentTime = e.currentTarget.currentTime; }} />
            <video className="h" data-src={`/video/impresoft/${s.n}_hover.mp4`} muted loop playsInline preload="none" />
          </div>
        </div>
      ))}
    </div>
  );
}

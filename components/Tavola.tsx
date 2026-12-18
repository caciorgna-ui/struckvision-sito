"use client";
import { useEffect, useRef } from "react";
import type { Board } from "@/lib/tavola";

// Animazioni Impresoft impaginate come le foto delle altre pagine progetto.
// Partono quando entrano nello schermo; passando sopra (o toccando su telefono) compare la versione con gli accenti gialli.
export default function Tavola({ b, width }: { b: Board; width: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const vids = [...ref.current!.querySelectorAll<HTMLVideoElement>("video.b")];
    const io = new IntersectionObserver((es) => es.forEach((e) => { const v = e.target as HTMLVideoElement; if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }), { rootMargin: "200px" });
    vids.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);
  const on = (el: HTMLElement, show: boolean) => {
    const v = el.querySelector<HTMLVideoElement>("video.b")!, h = el.querySelector<HTMLVideoElement>("video.h")!;
    if (show) { if (!h.src) h.src = h.dataset.src!; h.currentTime = v.currentTime; h.play().catch(() => {}); el.classList.add("on"); }
    else { el.classList.remove("on"); setTimeout(() => { if (!el.classList.contains("on")) h.pause(); }, 600); }
  };
  return (
    <div ref={ref} style={{ position: "relative", width, height: b.height }}>
      {b.rules.map((r, i) => <div key={"r" + i} className="rule" style={{ left: r.x, top: r.y, width: r.w }} />)}
      {b.ticks.map((t, i) => <div key={"t" + i} className="tick" style={{ left: t.x, top: t.y }} />)}
      {b.sides.map((s, i) => (<div key={"s" + i} className="abs" style={{ left: s.x, top: s.y, width: s.w }}>
        <div className="t13m up">{s.t}</div><div className="t13" style={{ color: "#737373" }}>{s.s}</div></div>))}
      {b.clips.map((c) => (<div key={c.n}>
        <div className="abs t13m" style={{ left: c.x, top: c.y - 20 }}>{c.num}</div>
        <div className="tv-v" style={{ left: c.x, top: c.y, width: c.w, height: c.h, background: c.bg }}
          onMouseEnter={(e) => on(e.currentTarget, true)} onMouseLeave={(e) => on(e.currentTarget, false)}
          onClick={(e) => { if (window.matchMedia("(hover: none)").matches) on(e.currentTarget, !e.currentTarget.classList.contains("on")); }}>
          <video className="b" src={c.src} poster={c.poster} muted loop playsInline preload="none"
            onTimeUpdate={(e) => { const h = e.currentTarget.nextElementSibling as HTMLVideoElement; if (h.src && Math.abs(h.currentTime - e.currentTarget.currentTime) > 0.1) h.currentTime = e.currentTarget.currentTime; }} />
          <video className="h" data-src={c.hover} muted loop playsInline preload="none" />
        </div></div>))}
    </div>
  );
}

"use client";
import { useEffect, useRef } from "react";
export default function Ring({ imgs, left, right, center }: { imgs: string[]; left: string; right: string; center: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { let raf = 0; const t0 = performance.now(); const items = Array.from(ref.current!.querySelectorAll<HTMLElement>(".ring-it"));
    const n = items.length; const tick = (now: number) => { const a0 = (now - t0) / 1000 * 0.08; const r = ref.current!; const R = Math.min(r.clientWidth * 0.26, 360);
      items.forEach((el, i) => { const a = a0 + (i / n) * Math.PI * 2; el.style.transform = `translate(-50%,-50%) translate(${Math.cos(a) * R}px, ${Math.sin(a) * R}px)`; });
      raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf); }, []);
  return (<div className="ring" ref={ref}>
    <div className="ring-l">{left}</div><div className="ring-c mono">{center}</div><div className="ring-r">{right}</div>
    {imgs.map((src, i) => <div key={i} className="ring-it" style={{ width: [90, 120, 100, 135, 110, 95, 125, 105, 115, 100, 130][i % 11] }}><img src={src} alt="" /></div>)}
  </div>);
}

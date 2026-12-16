"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { projects, cover } from "@/lib/content";
import { T, type Lang } from "@/lib/i18n";
export default function Slider({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { const el = ref.current!; const w = (e: WheelEvent) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { el.scrollLeft += e.deltaY; e.preventDefault(); } };
    el.addEventListener("wheel", w, { passive: false }); return () => el.removeEventListener("wheel", w); }, []);
  const list = [...projects].sort((a, b) => +a.num - +b.num);
  return (<div className="sld" ref={ref}>
    {list.map((p, i) => { const c = cover(p); const sv = p.services; const shown = sv.slice(0, 2).join(", ") + (sv.length > 2 ? `, ${T[lang].andMore}` : "");
      return (<Link key={p.slug} href={`/${lang}/projects/${p.slug}`} className="card" style={{ animationDelay: `${i * 0.06}s` }}>
        <div className="card-top"><span className="chip">{p.num}</span></div>
        <div className="rule" />
        <div className="bw card-img">{c ? <img src={c} alt={p.name} /> : <div className="ph" />}</div>
        <div className="card-name">{p.name.toUpperCase()}</div>
        <div className="mono mute">{shown || "—"}</div>
      </Link>); })}
  </div>);
}

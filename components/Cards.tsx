"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useSite } from "./SiteData";
import type { Lang } from "@/lib/i18n";
// Card del componente Figma "Project card" (Default / Hover), immagini CROP al 150%
export { CARDS } from "@/lib/cards";
export default function Cards({ lang }: { lang: Lang }) {
  const sc = useRef<HTMLDivElement>(null), tr = useRef<HTMLDivElement>(null);
  useEffect(() => { const t = setTimeout(() => tr.current?.classList.add("in"), 800);
    const el = sc.current!; const w = (e: WheelEvent) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { const max = el.scrollWidth - el.clientWidth; const n = el.scrollLeft + e.deltaY; if ((n > 0 && n < max) || (el.scrollLeft > 0 && e.deltaY < 0) || (el.scrollLeft < max && e.deltaY > 0)) { el.scrollLeft = n; e.preventDefault(); } } };
    el.addEventListener("wheel", w, { passive: false }); return () => { clearTimeout(t); el.removeEventListener("wheel", w); }; }, []);
  const { projects: list } = useSite(); // solo i progetti pubblicati, nell'ordine del pannello
  return (<div className="pcards" ref={sc}><div className="track" ref={tr} style={{ width: 48 + list.length * 552 }}>
    {list.map((p, i) => { const slug = p.slug, c = p.card;
      const services = c.svc || (lang === "it" ? "Servizi da definire" : "Services to be defined");
      return (<Link key={slug} href={`/${lang}/projects/${slug}`} className="pcard" style={{ left: 24 + i * 552, ["--i" as string]: i } as React.CSSProperties}>
        <div className="rule" style={{ left: 0, top: 0, width: 540 }} /><div className="tick" style={{ left: 0, top: 0 }} />
        <div className="chip pc-chip" style={{ width: 26, height: 16 }} /><div className="abs m10 pc-num">{p.num}</div>
        <div className="abs m10 svc">{services}</div>
        <div className="box">
          <div className="im" style={c.img ? { backgroundImage: `url(${c.img})`, backgroundSize: c.size, backgroundPosition: c.pos } : undefined} />
          <div className="vf"><i style={{ left: 13, top: 13, width: 515, height: 650 }} /><i style={{ left: 11, top: 11, width: 12, height: 12 }} /><i style={{ left: 518, top: 11, width: 12, height: 12 }} /><i style={{ left: 11, top: 653, width: 12, height: 12 }} /><i style={{ left: 518, top: 653, width: 12, height: 12 }} /><i style={{ left: 262, top: 330, width: 16, height: 16 }} /></div>
        </div>
        <div className="abs t13m up pc-name" style={{ left: 2 }}>{p.name}</div>
      </Link>); })}
  </div></div>);
}

// Versione mobile: card a scorrimento orizzontale con aggancio
export function MCards({ lang }: { lang: Lang }) {
  const { projects } = useSite();
  return (<div className="mcards">{projects.map((p) => { const slug = p.slug, c = p.card;
    return (<Link key={slug} href={`/${lang}/projects/${slug}`} className="mcard">
      <div className="m-rule" /><div className="mc-top"><span className="m-chip m10">{p.num}</span><span className="m10 up mute mc-svc">{c.svc || (lang === "it" ? "Servizi da definire" : "Services to be defined")}</span></div>
      <div className="mc-box"><div className="mc-im" style={c.img ? { backgroundImage: `url(${c.img})`, backgroundSize: c.size, backgroundPosition: c.pos } : undefined} /></div>
      <div className="t13m up mc-name">{p.name}</div>
    </Link>); })}</div>);
}

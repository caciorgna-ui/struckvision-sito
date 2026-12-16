"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { projects } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
// Card del componente Figma "Project card" (Default / Hover), immagini CROP al 150%
export const CARDS: [string, string | null, number, number, string][] = [
  ["impresoft", null, 1, 0, ""], ["saucony", "069", .469, .265, "Production // Social Media // Events"], ["nuova-simonelli", "110", .556, .222, "Production // Events"],
  ["hoka-lift-milano", "083", .556, .222, "Production // Identity // Social Media // Product Development // and more"], ["fiorin-fiorello-x-sease", null, 1, 0, "Art Direction // Identity // Events"],
  ["stanley", "181", .555, .222, "Production // Product Development // Events"], ["keen-italia", "062", .556, .222, "Art Direction // Production // Visual Merchandising"],
  ["victoria-arduino", "094", .556, .444, ""], ["moku-store", "153", .556, .222, "Art Direction // Production // Social Media // and more"],
  ["cultura", "135", .667, .167, "Identity // Product Development"], ["arca", "025", .667, .167, "Website"], ["progetto-auto", "133", .667, .167, "Art Direction // Production // Identity // Social Media"],
  ["take-it-easy", "013", .667, .167, "Art Direction // Identity // Social Media"], ["department-5", "139", .625, .188, "Production // Website // Social Media"],
];
export default function Cards({ lang }: { lang: Lang }) {
  const sc = useRef<HTMLDivElement>(null), tr = useRef<HTMLDivElement>(null);
  useEffect(() => { const t = setTimeout(() => tr.current?.classList.add("in"), 800);
    const el = sc.current!; const w = (e: WheelEvent) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { const max = el.scrollWidth - el.clientWidth; const n = el.scrollLeft + e.deltaY; if ((n > 0 && n < max) || (el.scrollLeft > 0 && e.deltaY < 0) || (el.scrollLeft < max && e.deltaY > 0)) { el.scrollLeft = n; e.preventDefault(); } } };
    el.addEventListener("wheel", w, { passive: false }); return () => { clearTimeout(t); el.removeEventListener("wheel", w); }; }, []);
  const list = CARDS.filter(([slug]) => projects.some((q) => q.slug === slug)); // solo i progetti pubblicati
  return (<div className="pcards" ref={sc}><div className="track" ref={tr} style={{ width: 48 + list.length * 552 }}>
    {list.map(([slug, img, sy, ty, svc], i) => { const p = projects.find((q) => q.slug === slug)!;
      const services = svc || (lang === "it" ? "Servizi da definire" : "Services to be defined");
      return (<Link key={slug} href={`/${lang}/projects/${slug}`} className="pcard" style={{ left: 24 + i * 552, ["--i" as string]: i } as React.CSSProperties}>
        <div className="rule" style={{ left: 0, top: 0, width: 540 }} /><div className="tick" style={{ left: 0, top: 0 }} />
        <div className="chip pc-chip" style={{ width: 26, height: 16 }} /><div className="abs m10 pc-num">{p.num}</div>
        <div className="abs m10 svc">{services}</div>
        <div className="box">
          <div className="im" style={img ? { backgroundImage: `url(/img/${img}.jpg)`, backgroundSize: `150% ${100 / sy}%`, backgroundPosition: `50% ${sy < 1 ? (ty / (1 - sy)) * 100 : 50}%` } : undefined} />
          <div className="vf"><i style={{ left: 13, top: 13, width: 515, height: 650 }} /><i style={{ left: 11, top: 11, width: 12, height: 12 }} /><i style={{ left: 518, top: 11, width: 12, height: 12 }} /><i style={{ left: 11, top: 653, width: 12, height: 12 }} /><i style={{ left: 518, top: 653, width: 12, height: 12 }} /><i style={{ left: 262, top: 330, width: 16, height: 16 }} /></div>
        </div>
        <div className="abs t13m up pc-name" style={{ left: 2 }}>{p.name}</div>
      </Link>); })}
  </div></div>);
}

// Versione mobile: card a scorrimento orizzontale con aggancio
export function MCards({ lang }: { lang: Lang }) {
  return (<div className="mcards">{CARDS.filter(([slug]) => projects.some((q) => q.slug === slug)).map(([slug, img, sy, ty, svc]) => { const p = projects.find((q) => q.slug === slug)!;
    return (<Link key={slug} href={`/${lang}/projects/${slug}`} className="mcard">
      <div className="m-rule" /><div className="mc-top"><span className="m-chip m10">{p.num}</span><span className="m10 up mute mc-svc">{svc || (lang === "it" ? "Servizi da definire" : "Services to be defined")}</span></div>
      <div className="mc-box"><div className="mc-im" style={img ? { backgroundImage: `url(/img/${img}.jpg)`, backgroundSize: `150% ${100 / sy}%`, backgroundPosition: `50% ${sy < 1 ? (ty / (1 - sy)) * 100 : 50}%` } : undefined} /></div>
      <div className="t13m up mc-name">{p.name}</div>
    </Link>); })}</div>);
}

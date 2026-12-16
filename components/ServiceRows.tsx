"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSite } from "./SiteData";
import type { Lang } from "@/lib/i18n";
// Componente Figma "Service row" (Default / Hover: sfondo grigio, descrizione che si apre, icona – )
export default function ServiceRows({ lang }: { lang: Lang }) {
  const { services } = useSite();
  const [vis, setVis] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVis(true), 10); return () => clearTimeout(t); }, []);
  return (<div style={{ paddingTop: 64, opacity: vis ? 1 : 0, transition: "opacity .8s cubic-bezier(.25,.46,.45,.94)" }}>
    {services.map((s) => (<div key={s.slug} className="srow">
      <Link href={`/${lang}/services/${s.slug}`} className="hd">
        <span className="chip" style={{ left: 24, top: 47, width: 21, height: 19 }} />
        <span className="abs m10" style={{ left: 28, top: 50 }}>{s.num}</span>
        <span className="abs" style={{ left: 61, top: 20, fontSize: 72, lineHeight: "72px", whiteSpace: "nowrap" }}>{s.title}</span>
        <span className="ic"><span className="plus">+</span></span>
      </Link>
      <div className="ct"><div className="t14" style={{ paddingLeft: 24, width: 664 }}>{s.desc[lang]}</div></div>
    </div>))}
  </div>);
}
// Versione mobile: tocca la riga per aprire la descrizione
export function MRows({ lang }: { lang: Lang }) {
  const { services } = useSite();
  const [open, setOpen] = useState<string | null>(null);
  return (<div className="m-top mrows">{services.map((s) => { const o = open === s.slug;
    return (<div key={s.slug} className={`mrow ${o ? "open" : ""}`}>
      <button className="mrow-hd" onClick={() => setOpen(o ? null : s.slug)}><span className="m-chip m10">{s.num}</span><span className="mrow-t">{s.title}</span><span className="mrow-i">{o ? "–" : "+"}</span></button>
      <div className="mrow-ct"><div><p className="t14" style={{ margin: "0 0 12px" }}>{s.desc[lang]}</p><Link className="m10" href={`/${lang}/services/${s.slug}`}>{lang === "it" ? "SCOPRI IL SERVIZIO →" : "DISCOVER THE SERVICE →"}</Link></div></div>
    </div>); })}</div>);
}

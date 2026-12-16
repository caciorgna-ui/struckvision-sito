"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { services } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
// Componente Figma "Service row" (Default / Hover: sfondo grigio, descrizione che si apre, icona – )
export default function ServiceRows({ lang }: { lang: Lang }) {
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

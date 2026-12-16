"use client";
import Link from "next/link";
import { useState } from "react";
import { services } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
export default function ServicesList({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState<string | null>(null);
  return (<div className="svl">
    {services.map((s) => { const o = open === s.slug;
      return (<div key={s.slug} className={`svl-row ${o ? "open" : ""}`}>
        <button className="svl-head" onClick={() => setOpen(o ? null : s.slug)}>
          <span className="chip">{s.num}</span><span className="svl-title">{s.title}</span><span className="svl-ic">{o ? "−" : "+"}</span>
        </button>
        <div className="svl-body"><div><p>{s.desc[lang]}</p><Link href={`/${lang}/services/${s.slug}`} className="mono">{lang === "it" ? "Scopri il servizio →" : "Discover the service →"}</Link></div></div>
      </div>); })}
  </div>);
}

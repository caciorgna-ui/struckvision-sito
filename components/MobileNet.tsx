"use client";
import Link from "next/link";
import { useState } from "react";
import { projects, services } from "@/lib/content";
import { NET_IMG } from "@/lib/net";
import { T, type Lang } from "@/lib/i18n";
// Versione mobile dello schema servizi × progetti: tocca un servizio per evidenziare i progetti collegati
export default function MobileNet({ lang }: { lang: Lang }) {
  const [sel, setSel] = useState<string | null>(null);
  const svc = sel ? services.find((s) => s.title === sel) : null;
  return (<section className="m-wrap mnet">
    <div className="m-rule" />
    <div className="mnet-svcs">
      {services.map((s) => (<button key={s.slug} className={`m11 mnet-svc ${sel === s.title ? "on" : ""}`} style={{ opacity: sel && sel !== s.title ? .45 : 1 }} onClick={() => setSel(sel === s.title ? null : s.title)}>{s.num}&nbsp;&nbsp;{s.title}</button>))}
    </div>
    {svc && <div className="mnet-bar"><button className="t13m" onClick={() => setSel(null)}>{T[lang].reset}</button><Link className="t13m" href={`/${lang}/services/${svc.slug}`}>{svc.title} →</Link></div>}
    <div className="mnet-list">
      {projects.map((p) => { const on = !sel || p.services.includes(sel); const img = NET_IMG[p.name];
        return (<Link key={p.slug} href={`/${lang}/projects/${p.slug}`} className="mnet-p" style={{ opacity: on ? 1 : .15 }}>
          <span className="ph" style={{ backgroundImage: img ? `url(/img/${img}.jpg)` : undefined, width: sel && on ? 56 : 32, height: sel && on ? 56 : 32, filter: `blur(${sel && on ? 4 : 2}px)` }} />
          <span><span className="m11"><span className="m-chip">{p.num}</span> {p.name}</span><span className="m11 mute" style={{ display: "block", marginTop: 4 }}>{p.services.join(" · ") || (lang === "it" ? "Servizi da definire" : "Services to be defined")}</span></span>
          {sel && on && <svg className="ln" width="2" height="100%"><line x1="1" y1="0" x2="1" y2="100%" stroke="#ddff00" strokeWidth="2" /></svg>}
        </Link>); })}
    </div>
  </section>);
}

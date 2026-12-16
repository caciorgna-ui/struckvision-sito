"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { projects, services, cover } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
const W = 1440, H = 1100, CX = 720, CY = 560;
export default function Network({ lang }: { lang: Lang }) {
  const [hov, setHov] = useState<{ t: "s" | "p"; k: string } | null>(null);
  const sv = useMemo(() => services.map((s, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / services.length; return { ...s, x: CX + Math.cos(a) * 260, y: CY + Math.sin(a) * 200 }; }), []);
  const pr = useMemo(() => projects.map((p, i) => { const a = -Math.PI / 2 - 0.22 + (i * 2 * Math.PI) / projects.length; return { ...p, x: CX + Math.cos(a) * 540, y: CY + Math.sin(a) * 430 }; }), []);
  const links = useMemo(() => pr.flatMap((p) => p.services.map((st) => ({ p: p.slug, s: sv.find((s) => s.title.toLowerCase() === st.toLowerCase())?.slug })).filter((l) => l.s)) as { p: string; s: string }[], [pr, sv]);
  const on = (l: { p: string; s: string }) => !!hov && ((hov.t === "s" && hov.k === l.s) || (hov.t === "p" && hov.k === l.p));
  const activeS = new Set(links.filter(on).map((l) => l.s)), activeP = new Set(links.filter(on).map((l) => l.p));
  const dim = (isOn: boolean) => (hov && !isOn ? 0.25 : 1);
  return (
    <section className="net">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="net-svg">
        {Array.from({ length: 9 * 7 }).map((_, i) => <circle key={i} cx={24 + (i % 9) * 174} cy={40 + Math.floor(i / 9) * 170} r={2} fill="#bfbfbf" />)}
        {links.map((l, i) => { const a = pr.find((p) => p.slug === l.p)!, b = sv.find((s) => s.slug === l.s)!; const o = on(l);
          return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={o ? "#ddff00" : "#000"} strokeOpacity={o ? 1 : 0.1} strokeWidth={o ? 1.5 : 1} style={{ transition: "stroke .3s, stroke-opacity .3s" }} />; })}
      </svg>
      <div className="net-hub" style={{ left: `${(CX / W) * 100}%`, top: `${(CY / H) * 100}%`, opacity: hov ? 0 : 1 }}><img src="/smart-logo.svg" alt="" /></div>
      {sv.map((s) => { const a = hov?.t === "s" ? hov.k === s.slug : activeS.has(s.slug);
        return <Link key={s.slug} href={`/${lang}/services/${s.slug}`} className={`net-svc mono ${a ? "on" : ""}`} style={{ left: `${(s.x / W) * 100}%`, top: `${(s.y / H) * 100}%`, opacity: dim(a) }}
          onMouseEnter={() => setHov({ t: "s", k: s.slug })} onMouseLeave={() => setHov(null)}>{s.num}&nbsp;&nbsp;{s.title}</Link>; })}
      {pr.map((p) => { const a = hov?.t === "p" ? hov.k === p.slug : activeP.has(p.slug); const big = hov?.t === "p" && hov.k === p.slug; const c = cover(p);
        return <Link key={p.slug} href={`/${lang}/projects/${p.slug}`} className={`net-prj ${big ? "big" : ""} ${p.x > CX + 200 ? "rt" : ""}`} style={{ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%`, opacity: dim(a) }}
          onMouseEnter={() => setHov({ t: "p", k: p.slug })} onMouseLeave={() => setHov(null)}>
          <span className="ph">{c ? <img src={c} alt="" /> : null}</span>
          <span className="tx mono"><span className="chip">{p.num}</span> {p.name}{big && <span className="mute" style={{ display: "block", marginTop: 4 }}>{String(p.services.length).padStart(2, "0")} / 08</span>}</span>
        </Link>; })}
    </section>);
}

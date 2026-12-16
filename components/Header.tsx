"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { T, type Lang } from "@/lib/i18n";
export default function Header({ lang }: { lang: Lang }) {
  const path = usePathname() || `/${lang}`;
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const t = T[lang];
  const seg = path.split("/")[2] || "";
  const suffix = ({ about: t.about, services: t.services, projects: t.projects, community: t.community } as Record<string, string>)[seg];
  const isSub = !!path.split("/")[3];
  const logo = "Struck Vision" + (suffix && !isSub ? " | " + suffix : "");
  const other = (l: Lang) => path.replace(/^\/(en|it)/, `/${l}`);
  const items: [string, string][] = [["about", t.about], ["services", t.services], ["projects", t.projects], ["community", t.community], ["contact", t.work]];
  return (<>
    <div className="hdr-bg" />
    <Link href={`/${lang}`} className="hdr-logo t16m">{logo}</Link>
    <nav className="hdr-lang t14"><Link href={other("it")} className={lang === "it" ? "on" : ""}>IT</Link><Link href={other("en")} className={lang === "en" ? "on" : ""}>EN</Link></nav>
    <button className="burger" aria-label="Menu" onClick={() => setOpen(true)}><i style={{ top: 8 }} /><i style={{ top: 15 }} /></button>
    <div className={`menu ${open ? "open" : ""}`}>
      <div className="lp">
        <div className="ph" style={{ backgroundImage: "url(/img/032.jpg)" }} /><div className="sh" />
        <div className="abs m10 fade" style={{ left: 649, top: 24, color: "#fff" }}>© 2026</div>
        <a className="abs m10 fade" style={{ left: 24, bottom: 31, color: "#fff" }} href="mailto:info@struckvision.com">info@struckvision.com</a>
        <a className="abs m10 fade" style={{ left: 682, bottom: 31, color: "#fff" }} href="https://www.instagram.com/struckvision" target="_blank">IG</a>
      </div>
      <div className="rp">
        <div className="abs m10 mute fade" style={{ left: 24, top: 24 }}><div>Milano 45.4642° N, 9.1900° E</div><div style={{ marginTop: 2 }}>Civitanova Marche 43.3070° N, 13.7300° E</div></div>
        <div className="links fade">
          {items.map(([k, l], i) => (<div key={k}>
            <div className="chip" style={{ left: 0, top: 4 + i * 44, width: 24, height: 16 }} />
            <div className="abs m10" style={{ left: 4, top: 7 + i * 44 }}>{String(i + 1).padStart(2, "0")}</div>
            <Link href={`/${lang}/${k}`} className="t16m" style={{ top: i * 44 }}>{l}</Link>
            <div className="rule" style={{ left: 0, top: 34 + i * 44, width: 672 }} />
          </div>))}
        </div>
        <div className="abs m10 fade" style={{ left: 24, bottom: 31 }}>{lang.toUpperCase()}</div>
        <button className="close" aria-label="Close" onClick={() => setOpen(false)}><svg width="24" height="24" viewBox="0 0 24 24"><path d="M1 1L23 23M23 1L1 23" stroke="#000" strokeWidth="1" /></svg></button>
      </div>
      <Link href={`/${lang}`} className="mlogo t16m">Struck Vision</Link>
    </div>
  </>);
}

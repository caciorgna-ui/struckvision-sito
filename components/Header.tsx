"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { T, type Lang } from "@/lib/i18n";
import { menuImg } from "@/lib/content";
export default function Header({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const path = usePathname() || `/${lang}`;
  useEffect(() => setOpen(false), [path]);
  const other = (l: Lang) => path.replace(/^\/(en|it)/, `/${l}`);
  const t = T[lang];
  const items: [string, string][] = [["about", t.about], ["services", t.services], ["projects", t.projects], ["community", t.community], ["contact", t.work]];
  return (<>
    <header className="hdr">
      <Link href={`/${lang}`} className="logo">Struck Vision</Link>
      <div className="right">
        <nav className="lang"><Link href={other("it")} className={lang === "it" ? "on" : ""}>IT</Link><Link href={other("en")} className={lang === "en" ? "on" : ""}>EN</Link></nav>
        <button aria-label="Menu" className={`burger ${open ? "open" : ""}`} onClick={() => setOpen(!open)}><span /><span /></button>
      </div>
    </header>
    <div className={`menu ${open ? "open" : ""}`} aria-hidden={!open}>
      <div className="photo"><img src={menuImg} alt="" /><div className="cap mono">© 2026 — info@struckvision.com</div></div>
      <div className="links">
        {items.map(([k, label], i) => (
          <Link key={k} href={`/${lang}/${k}`} className="item" style={{ transitionDelay: `${0.25 + i * 0.06}s` }}>
            <span className="chip">{String(i + 1).padStart(2, "0")}</span>{label}
          </Link>))}
      </div>
    </div>

  </>);
}

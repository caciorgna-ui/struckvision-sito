import Link from "next/link";
import { T, type Lang } from "@/lib/i18n";
import Clock from "./Clock";
export default function Footer({ lang }: { lang: Lang }) {
  const t = T[lang];
  const idx: [string, string][] = [["about", t.about], ["services", t.services], ["projects", t.projects], ["community", t.community]];
  return (
    <footer className="ftr">
      <div className="brand"><img src="/smart-logo.svg" alt="Struck Vision" /><div style={{ fontSize: 16 }}>Struck Vision</div><div className="mute">{t.tagline}</div></div>
      <div className="col"><div className="mono mute lbl">{t.index}</div>{idx.map(([k, l], i) => <Link key={k} href={`/${lang}/${k}`}><span className="mono mute" style={{ marginRight: 10 }}>{String(i + 1).padStart(2, "0")}</span>{l}</Link>)}</div>
      <div className="col"><div className="mono mute lbl">{t.studios}</div><p>Milano</p><p className="mono mute">45.4642° N, 9.1900° E</p><p style={{ marginTop: 14 }}>Civitanova Marche</p><p className="mono mute">43.3070° N, 13.7300° E</p></div>
      <div className="col"><div className="mono mute lbl">{t.contact}</div><a href="mailto:info@struckvision.com">info@struckvision.com</a><a href="https://www.instagram.com/struckvision" target="_blank">Instagram ↗</a><Link href={`/${lang}/contact`}>{t.work}</Link></div>
      <div className="bottom mono"><span>© 2026 Struck Vision</span><Clock /></div>
    </footer>);
}

import Link from "next/link";
import { T, type Lang } from "@/lib/i18n";
import Clock from "./Clock";
export default function Footer({ lang }: { lang: Lang }) {
  const t = T[lang];
  const idx: [string, string][] = [["about", t.about], ["services", t.services], ["projects", t.projects], ["community", t.community]];
  return (<>
  <footer className="mob-only m-ftr">
    <img src="/smart-logo.svg" alt="Struck Vision" style={{ width: 62, height: 41 }} />
    <div className="t16m" style={{ marginTop: 16 }}>Struck Vision</div><div className="t14 mute">Some people like it, others feel struck!</div>
    <div className="m-fgrid">
      <div><div className="m10 mute" style={{ marginBottom: 10 }}>{t.index}</div>{idx.map(([k, l], i) => <Link key={k} href={`/${lang}/${k}`} className="m-fl"><span className="m10 mute">{String(i + 1).padStart(2, "0")}</span> {l}</Link>)}</div>
      <div><div className="m10 mute" style={{ marginBottom: 10 }}>{t.contact}</div><a className="m-fl" href="mailto:info@struckvision.com">info@struckvision.com</a><a className="m-fl" href="https://www.instagram.com/struckvision" target="_blank">Instagram ↗</a><Link className="m-fl" style={{ fontWeight: 500 }} href={`/${lang}/contact`}>{t.work}</Link></div>
      <div><div className="m10 mute" style={{ marginBottom: 10 }}>{t.studios}</div><div className="t14">Milano</div><div className="m10 mute">45.4642° N, 9.1900° E</div><div className="t14" style={{ marginTop: 8 }}>Civitanova Marche</div><div className="m10 mute">43.3070° N, 13.7300° E</div></div>
    </div>
    <div className="m-rule" style={{ marginTop: 32 }} /><div className="m10" style={{ marginTop: 12 }}>© 2026 Struck Vision</div>
  </footer>
  <footer className="ftr dsk">
    <img src="/smart-logo.svg" alt="Struck Vision" className="abs" style={{ left: 24, top: 40, width: 78, height: 52 }} />
    <div className="abs t16m" style={{ left: 24, top: 116 }}>Struck Vision</div>
    <div className="abs t14 mute" style={{ left: 24, top: 142 }}>Some people like it, others feel struck!</div>
    <div className="abs m10 mute" style={{ left: 480, top: 40 }}>{t.index}</div>
    {idx.map(([k, l], i) => <Link key={k} href={`/${lang}/${k}`} className="idx" style={{ left: 480, top: 64 + i * 26 }}><span className="m10">{String(i + 1).padStart(2, "0")}</span><span className="t14">{l}</span></Link>)}
    <div className="abs m10 mute" style={{ left: 840, top: 40 }}>{t.studios}</div>
    <div className="abs t14" style={{ left: 840, top: 64 }}>Milano</div>
    <div className="abs m10 mute" style={{ left: 840, top: 86 }}>45.4642° N, 9.1900° E</div>
    <div className="abs t14" style={{ left: 840, top: 114 }}>Civitanova Marche</div>
    <div className="abs m10 mute" style={{ left: 840, top: 136 }}>43.3070° N, 13.7300° E</div>
    <Link href={`/${lang}/contact`} className="abs m10 mute" style={{ left: 1160, top: 40 }}>{t.contact}</Link>
    <a className="abs t14" style={{ left: 1160, top: 64 }} href="mailto:info@struckvision.com">info@struckvision.com</a>
    <a className="abs t14" style={{ left: 1160, top: 90 }} href="https://www.instagram.com/struckvision" target="_blank">Instagram ↗</a>
    <Link className="abs t14" style={{ left: 1160, top: 116, fontWeight: 500 }} href={`/${lang}/contact`}>{t.work}</Link>
    <div className="rule" style={{ left: 24, top: 360, width: 1392 }} />
    <div className="abs m10" style={{ left: 24, top: 378 }}>© 2026 Struck Vision</div>
    <Clock />
  </footer></>);
}

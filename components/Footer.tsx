import Link from "next/link";
import { T, type Lang } from "@/lib/i18n";
import Clock from "./Clock";
export default function Footer({ lang }: { lang: Lang }) {
  const t = T[lang];
  const idx: [string, string][] = [["about", t.about], ["services", t.services], ["projects", t.projects], ["community", t.community]];
  return (<>
  {/* smartphone: stesso footer del desktop (stessa disposizione), impaginato su 960 e riproporzionato a 720 */}
  <div className="ph-only" style={{ width: 720, height: 306.375, overflow: "hidden" }}><footer className="ftr" style={{ width: 960, zoom: 0.75 }}>
    <img src="/smart-logo.svg" alt="Struck Vision" className="abs" style={{ left: 24, top: 40, width: 78, height: 52 }} />
    <div className="abs t16m" style={{ left: 24, top: 116 }}>Struck Vision</div>
    <div className="abs t14 mute" style={{ left: 24, top: 142, width: 240 }}>Some people like it, others feel struck!</div>
    <div className="abs m10 mute" style={{ left: 320, top: 40 }}>{t.index}</div>
    {idx.map(([k, l], i) => <Link key={k} href={`/${lang}/${k}`} className="idx" style={{ left: 320, top: 64 + i * 26 }}><span className="m10">{String(i + 1).padStart(2, "0")}</span><span className="t14">{l}</span></Link>)}
    <div className="abs m10 mute" style={{ left: 540, top: 40 }}>{t.studios}</div>
    <div className="abs t14" style={{ left: 540, top: 64 }}>Milano</div>
    <div className="abs m10 mute" style={{ left: 540, top: 86 }}>45.4642° N, 9.1900° E</div>
    <div className="abs t14" style={{ left: 540, top: 114 }}>Civitanova Marche</div>
    <div className="abs m10 mute" style={{ left: 540, top: 136 }}>43.3070° N, 13.7300° E</div>
    <Link href={`/${lang}/contact`} className="abs m10 mute" style={{ left: 766, top: 40 }}>{t.contact}</Link>
    <a className="abs t14" style={{ left: 766, top: 64 }} href="mailto:info@struckvision.com">info@struckvision.com</a>
    <a className="abs t14" style={{ left: 766, top: 90 }} href="https://www.instagram.com/struckvision" target="_blank">Instagram ↗</a>
    <Link className="abs t14" style={{ left: 766, top: 116, fontWeight: 500 }} href={`/${lang}/contact`}>{t.work}</Link>
    <div className="rule" style={{ left: 24, top: 360, width: 912 }} />
    <div className="abs m10" style={{ left: 24, top: 378 }}>© 2026 Struck Vision</div>
    <Clock left={866} top={376} />
  </footer></div>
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

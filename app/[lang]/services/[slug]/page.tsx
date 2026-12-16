import Link from "next/link";
import { notFound } from "next/navigation";
import Dots from "@/components/Dots";
import SlimForm, { MSlimForm } from "@/components/SlimForm";
import Footer from "@/components/Footer";
import Enter from "@/components/Enter";
import { services, serviceBySlug, projectSlugByName } from "@/lib/content";
import { LANGS, T, type Lang } from "@/lib/i18n";
export function generateStaticParams() { return LANGS.flatMap((lang) => services.map((s) => ({ lang, slug: s.slug }))); }
const COL = [24, 372, 720, 1068];
export default async function ServicePage({ params }: { params: Promise<{ lang: Lang; slug: string }> }) {
  const { lang, slug } = await params; const s = serviceBySlug(slug); if (!s) notFound();
  const rows = Math.ceil(s.clients.length / 4); const ruleEnd = 700 + rows * 470; const formY = ruleEnd + 120; const footY = formY + 290;
  return (<>
  <div className="mob-only m-top m-wrap">
    <div className="m-dots"><Dots name={s.title} /></div>
    <Enter><div className="m10 g9">{T[lang].serviceK} {s.num}</div><div style={{ fontWeight: 500, fontSize: 44, lineHeight: "44px", margin: "6px 0 16px" }}>{s.title}</div><div className="t14">{s.desc[lang]}</div></Enter>
    <div className="m-grid2" style={{ marginTop: 40 }}>{s.clients.map((c) => { const ps = projectSlugByName(c.name); return (<Link key={c.name} href={ps ? `/${lang}/projects/${ps}` : "#"}>
      <div className="m-rule" /><div className="t13m up m-label">{c.name}:</div><div className="m-cell" style={{ aspectRatio: "340 / 396" }}>{c.img && <div className="img" style={{ backgroundImage: `url(${c.img})` }} />}</div></Link>); })}</div>
    <MSlimForm lang={lang} service={s.title} />
  </div>
  <div className="mob-only"><Footer lang={lang} /></div>
  <div className="dsk" style={{ position: "relative", width: 1440, height: footY + 460 }}>
    <div className="abs" style={{ left: 120, top: 100 }}><Dots name={s.title} /></div>
    <Enter style={{ position: "absolute", left: 740, top: 200 }}>
      <div className="m10 g9">{T[lang].serviceK} {s.num}</div>
      <div style={{ fontWeight: 500, fontSize: 68, lineHeight: "66px", marginTop: 7, whiteSpace: "nowrap" }}>{s.title}</div>
      <div className="t14" style={{ width: 620, marginTop: 24 }}>{s.desc[lang]}</div>
    </Enter>
    {Array.from({ length: rows }).map((_, r) => <div key={r}><div className="rule" style={{ left: 24, top: 700 + r * 470, width: 1392 }} />{COL.map((x) => <div key={x} className="tick" style={{ left: x, top: 700 + r * 470 }} />)}</div>)}
    {s.clients.map((c, i) => { const x = COL[i % 4], y = 700 + Math.floor(i / 4) * 470; const ps = projectSlugByName(c.name);
      return (<Link key={c.name} href={ps ? `/${lang}/projects/${ps}` : "#"}>
        <div className="abs t13m up" style={{ left: x + 2, top: y + 6 }}>{c.name}:</div>
        <div className="cell" style={{ left: x + 4, top: y + 26, width: 340, height: 396 }}>{c.img && <div className="img" style={{ backgroundImage: `url(${c.img})` }} />}</div>
      </Link>); })}
    <div className="rule" style={{ left: 24, top: ruleEnd, width: 1392 }} />
    <div className="abs" style={{ left: 0, top: formY }}><SlimForm lang={lang} service={s.title} /></div>
    <div className="abs" style={{ left: 0, top: footY }}><Footer lang={lang} /></div>
  </div></>);
}

import Link from "next/link";
import { notFound } from "next/navigation";
import Dots from "@/components/Dots";
import SlimForm, { MSlimForm } from "@/components/SlimForm";
import Footer from "@/components/Footer";
import { Rule } from "@/components/Ph";
import Enter from "@/components/Enter";
import { services } from "@/lib/content";
import { getSite, findService, projectSlug } from "@/lib/site";
import { LANGS, T, type Lang } from "@/lib/i18n";
export function generateStaticParams() { return LANGS.flatMap((lang) => services.map((s) => ({ lang, slug: s.slug }))); }
const COL = [24, 372, 720, 1068];
export default async function ServicePage({ params }: { params: Promise<{ lang: Lang; slug: string }> }) {
  const { lang, slug } = await params; const site = await getSite(); const s = findService(site, slug); if (!s) notFound();
  const projectSlugByName = (n: string) => projectSlug(site, n);
  const rows = Math.ceil(s.clients.length / 4); const ruleEnd = 700 + rows * 470; const formY = ruleEnd + 120; const footY = formY + 290;
  return (<>
  <div className="ph-only" style={{ width: 720, paddingTop: 100 }}>
    <div style={{ marginLeft: 120, width: 480, height: 480 }}><Dots name={s.title} /></div>
    <Enter style={{ padding: "40px 24px 0" }}>
      <div className="m10 g9">{T[lang].serviceK} {s.num}</div>
      <div style={{ fontWeight: 500, fontSize: 72, lineHeight: "72px", marginTop: 7, whiteSpace: "normal" }}>{s.title}</div>
      <div className="t14" style={{ width: 620, marginTop: 24 }}>{s.desc[lang]}</div>
    </Enter>
    <div style={{ marginTop: 64 }}>
      {Array.from({ length: Math.ceil(s.clients.length / 3) }).map((_, r) => (<Rule key={r} ticks={[0, 224, 448]} h={26 + 252 + 40} mb={0}>
        {s.clients.slice(r * 3, r * 3 + 3).map((c, k) => { const ps = projectSlugByName(c.name); const x = k * 224;
          return (<Link key={c.name} href={ps ? `/${lang}/projects/${ps}` : "#"}>
            <div className="abs t13m up" style={{ left: x + 4, top: 6 }}>{c.name}:</div>
            <div className="cell" style={{ left: x + 4, top: 26, width: 216, height: 252 }}>{c.img && <div className="img" style={{ backgroundImage: `url(${c.img})` }} />}</div>
          </Link>); })}
      </Rule>))}
      <Rule h={1} mb={0} />
    </div>
    <div style={{ position: "relative", width: 720, height: 190, marginTop: 48, marginBottom: 72, overflow: "hidden" }}><SlimForm lang={lang} service={s.title} /></div>
    <Footer lang={lang} />
  </div>
  <div className="dsk" style={{ position: "relative", width: 1440, height: `calc(${footY}px + var(--vh))` }}>
    <div className="abs" style={{ left: 120, top: 100 }}><Dots name={s.title} /></div>
    <Enter style={{ position: "absolute", left: 740, top: 200 }}>
      <div className="m10 g9">{T[lang].serviceK} {s.num}</div>
      <div style={{ fontWeight: 500, fontSize: 72, lineHeight: "72px", marginTop: 7, whiteSpace: "nowrap" }}>{s.title}</div>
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

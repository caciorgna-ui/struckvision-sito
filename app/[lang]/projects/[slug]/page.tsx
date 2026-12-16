import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import Ring from "@/components/Ring";
import { projects, projectBySlug, serviceSlugByTitle } from "@/lib/content";
import { LANGS, T, type Lang } from "@/lib/i18n";
export function generateStaticParams() { return LANGS.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug }))); }
const COLS = [24, 198, 372, 546, 720, 894, 1068, 1242, 1410], ROWS = [32, 188, 344, 500, 656, 812];
export default async function ProjectPage({ params }: { params: Promise<{ lang: Lang; slug: string }> }) {
  const { lang, slug } = await params; const p = projectBySlug(slug); if (!p) notFound();
  const x = p[lang], t = T[lang]; const main = p.main.filter(Boolean) as string[]; const ring = (p.ring.filter(Boolean) as string[]);
  const svcLinks = p.services.map((s) => ({ s, slug: serviceSlugByTitle(s) }));
  const labels: [number, number, string, string][] = [[1, 0, t.client, x.client], [6, 1, t.services_, x.services], [0, 4, t.year, x.year], [5, 4, t.location, x.location]];
  const cell = (k: number, src?: string) => (<div className="pg-cell"><div className="mono pg-n">{String(k).padStart(2, "0")}</div><div className="bw imgbox">{src && <img src={src} alt="" />}</div></div>);
  return (<>
    <section className="ph-hero">
      {p.hero && <img className="ph-photo" src={p.hero} alt="" />}
      <div className="ph-diff">
        {COLS.flatMap((cx) => ROWS.map((cy) => <span key={cx + "-" + cy} className="ph-dot" style={{ left: `${cx / 14.4}%`, top: `${cy / 8.6}%` }} />))}
        {labels.map(([c, r, l, v]) => <div key={l} className="ph-lab" style={{ left: `${COLS[c] / 14.4}%`, top: `calc(${ROWS[r] / 8.6}% + 18px)` }}><div className="mono">{l}</div><div className="ph-val">{v}</div></div>)}
        <div className="ph-right"><span className="mono">N°{x.num}</span><p>{x.desc}</p></div>
      </div>
    </section>
    <section className="sheet">
      <div className="sheet-top">{[[t.n, x.num], [t.title, x.client], [t.service, p.services[0] || "—"], [t.yr, x.year]].map(([k, v]) => <div key={k}><span className="chip">{k}</span><div className="sheet-v mono">{v}</div></div>)}</div>
      <div className="sheet-d mono"><div className="mute">{t.details}</div>
        {[[lang === "it" ? "Cliente" : "Client", x.client], [t.subtitle, x.subtitle], [t.services_.replace(":", ""), x.services], [t.description, x.desc], [t.location.replace(":", ""), x.location]].map(([k, v]) => <div key={k} className="sheet-row"><span>{k}</span><span>{v}</span></div>)}
      </div>
    </section>
    {main.length > 0 && <section className="wrap pg">
      <div className="rule" />
      <div className="pg-2">{cell(1, main[0])}{cell(2, main[1] || main[0])}</div>
      <div className="pg-tex">
        <Reveal className="tex">{p.tex && <img src={p.tex} alt="" />}<div className="tex-veil" /><p>{x.quote}</p></Reveal>
        <div className="pg-side"><div className="mono">{x.client}</div><div className="mute">{x.sideSub}</div></div>
      </div>
      <div className="rule" />
      <div className="pg-3">{cell(3, main[2] || main[0])}{cell(4, main[3] || main[0])}{cell(5, main[4] || main[0])}
        <div className="pg-side"><div className="mono">{t.client}</div><p className="mute">{x.reality}</p>
          <div className="mono" style={{ marginTop: 16, display: "flex", flexWrap: "wrap", gap: 6 }}>{svcLinks.map(({ s, slug }) => slug ? <Link key={s} className="chip" href={`/${lang}/services/${slug}`}>{s}</Link> : null)}</div></div>
      </div>
    </section>}
    {ring.length > 0 && <Ring imgs={ring} left={x.client} right={p.services.join(", ")} center={x.year} />}
    <div className="wrap" style={{ padding: "40px 24px 80px" }}><Link className="mono" href={`/${lang}/projects`}>{t.back}</Link></div>
  </>);
}

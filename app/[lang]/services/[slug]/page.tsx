import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import Dots from "@/components/Dots";
import SlimForm from "@/components/SlimForm";
import { services, serviceBySlug, projectSlugByName } from "@/lib/content";
import { LANGS, type Lang } from "@/lib/i18n";
export function generateStaticParams() { return LANGS.flatMap((lang) => services.map((s) => ({ lang, slug: s.slug }))); }
export default async function ServicePage({ params }: { params: Promise<{ lang: Lang; slug: string }> }) {
  const { lang, slug } = await params; const s = serviceBySlug(slug); if (!s) notFound();
  const i = services.indexOf(s);
  return (<div className="wrap page">
    <div className="svc-hero">
      <div className="svc-dots"><Dots kind={i} /></div>
      <div className="svc-txt">
        <Reveal className="mono mute">{lang === "it" ? "SERVIZIO" : "SERVICE"} {s.num}</Reveal>
        <Reveal as="h1" className="svc-title" delay={0.05}>{s.title}</Reveal>
        <Reveal delay={0.1}><p style={{ maxWidth: 560 }}>{s.desc[lang]}</p></Reveal>
      </div>
    </div>
    <div className="rule" style={{ marginTop: 40 }} />
    <div className="svc-grid">
      {s.clients.map((c, k) => { const ps = projectSlugByName(c.name);
        return (<Reveal key={c.name} delay={k * 0.06} className="svc-cell">
          <Link href={ps ? `/${lang}/projects/${ps}` : "#"}><div className="bw imgbox">{c.img && <img src={c.img} alt={c.name} />}</div>
            <div className="mono" style={{ marginTop: 8 }}><span className="chip">{String(k + 1).padStart(2, "0")}</span> {c.name.toUpperCase()}</div></Link>
        </Reveal>); })}
    </div>
    <SlimForm lang={lang} service={s.title} />
  </div>);
}

import Reveal from "@/components/Reveal";
import { community, communityImg } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
export default async function Community({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params; const c = community[lang];
  return (<div className="wrap page">
    <Reveal as="h1" className="statement">{c.p1}</Reveal>
    <Reveal className="rule" delay={0.1} />
    <div className="two">
      <Reveal className="bw imgbox tall"><img src={communityImg} alt="STEAM" /></Reveal>
      <Reveal className="txt" delay={0.1}><div className="mono mute">(COMMUNITY)</div><p>{c.p2}</p><div className="mono mute" style={{ marginTop: 28 }}>(STEAM)</div><p>{c.p3}</p></Reveal>
    </div>
  </div>);
}

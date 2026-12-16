import Reveal from "@/components/Reveal";
import { about, aboutImgs } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
export default async function About({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params; const a = about[lang];
  return (<div className="wrap page">
    <Reveal as="h1" className="statement">{a.statement}</Reveal>
    <Reveal className="rule" delay={0.1} />
    <div className="two">{aboutImgs.map((src, i) => <Reveal key={i} className="bw imgbox" delay={0.15 + i * 0.1}><img src={src} alt="" /></Reveal>)}</div>
    <div className="two txt">
      <Reveal><div className="mono mute">{a.lStudio}</div><p>{a.studio}</p></Reveal>
      <Reveal delay={0.1}><div className="mono mute">{a.lMethod}</div><p>{a.method}</p><div className="mono mute" style={{ marginTop: 28 }}>{a.lLoc}</div><p>{a.locations}</p></Reveal>
    </div>
  </div>);
}

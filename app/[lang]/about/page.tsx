import Enter from "@/components/Enter";
import { Rule, Cell, W } from "@/components/Ph";
import Footer from "@/components/Footer";
import Marquee from "@/components/Marquee";
import { about } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
export default async function About({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params; const a = about[lang];
  return (<>
    <div className="ph-only" style={{ width: 720, padding: "94px 0 80px" }}>
      <Enter style={{ padding: "0 24px" }}><div style={{ fontSize: 32, lineHeight: "36px", letterSpacing: "-0.32px" }}>{a.statement}</div></Enter>
      <Enter delay={0.1} style={{ marginTop: 56 }}>
        <Rule h={26 + 448}><Cell w={W} h={448} src="/img/051.jpg" /></Rule>
        <Rule h={26 + 448}><Cell w={W} h={448} src="/img/034.jpg" /></Rule>
      </Enter>
      <Enter onView style={{ padding: "52px 24px 0", width: 608 + 24 }}>
        <div className="m10 mute">{a.lStudio}</div><div className="t14" style={{ marginTop: 5 }}>{a.studio}</div>
        <div className="m10 mute" style={{ marginTop: 40 }}>{a.lMethod}</div><div className="t14" style={{ marginTop: 5 }}>{a.method}</div>
        <div className="m10 mute" style={{ marginTop: 40 }}>{a.lLoc}</div><div className="t14" style={{ marginTop: 5 }}>{a.locations}</div>
      </Enter>
    </div>
    <div className="dsk" style={{ position: "relative", width: 1440, height: 1106 }}>
      <Enter style={{ position: "absolute", left: 24, top: 94, width: 920 }}><div style={{ fontSize: 32, lineHeight: "36px", letterSpacing: "-0.32px" }}>{a.statement}</div></Enter>
      <Enter style={{ position: "absolute", left: 24, top: 246, width: 1392, height: 486 }}>
        <div className="rule" style={{ left: 0, top: 0, width: 1392 }} /><div className="tick" style={{ left: 0, top: 0 }} /><div className="tick" style={{ left: 702, top: 0 }} />
        <div className="cell" style={{ left: 0, top: 26, width: 690, height: 460 }}><div className="img" style={{ backgroundImage: "url(/img/051.jpg)" }} /></div>
        <div className="cell" style={{ left: 702, top: 26, width: 690, height: 460 }}><div className="img" style={{ backgroundImage: "url(/img/034.jpg)" }} /></div>
      </Enter>
      <Enter style={{ position: "absolute", left: 0, top: 792, width: 1440, height: 164 }}>
        <div className="abs m10 mute" style={{ left: 24, top: 0 }}>{a.lStudio}</div><div className="abs t14" style={{ left: 24, top: 18, width: 560 }}>{a.studio}</div>
        <div className="abs m10 mute" style={{ left: 740, top: 0 }}>{a.lMethod}</div><div className="abs t14" style={{ left: 740, top: 18, width: 560 }}>{a.method}</div>
        <div className="abs m10 mute" style={{ left: 740, top: 106 }}>{a.lLoc}</div><div className="abs t14" style={{ left: 740, top: 124, width: 560 }}>{a.locations}</div>
      </Enter>
    </div>
    <Footer lang={lang} /><div style={{ height: 28 }} /><Marquee />
  </>);
}

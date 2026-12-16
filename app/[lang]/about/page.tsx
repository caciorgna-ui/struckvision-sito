import Enter from "@/components/Enter";
import { Rule, Cell, FW } from "@/components/Ph";
import Footer from "@/components/Footer";
import Marquee from "@/components/Marquee";
import { getSite } from "@/lib/site";
import type { Lang } from "@/lib/i18n";
export default async function About({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params; const site = await getSite(); const a = site.about[lang]; const [i1, i2] = site.aboutImgs;
  return (<>
    <div className="ph-only" style={{ width: 720, padding: "94px 0 80px" }}>
      <Enter style={{ padding: "0 24px" }}><div style={{ fontSize: 24, lineHeight: "28px" }}>{a.statement}</div></Enter>
      <Enter delay={0.1} style={{ marginTop: 56 }}>
        <Rule h={26 + 448}><Cell w={FW} h={443} src={i1} /></Rule>
        <Rule h={26 + 448}><Cell w={FW} h={443} src={i2} /></Rule>
      </Enter>
      <Enter onView style={{ padding: "52px 24px 0", width: 608 + 24 }}>
        <div className="m10 mute">{a.lStudio}</div><div className="t14" style={{ marginTop: 5 }}>{a.studio}</div>
        <div className="m10 mute" style={{ marginTop: 40 }}>{a.lMethod}</div><div className="t14" style={{ marginTop: 5 }}>{a.method}</div>
        <div className="m10 mute" style={{ marginTop: 40 }}>{a.lLoc}</div><div className="t14" style={{ marginTop: 5 }}>{a.locations}</div>
      </Enter>
    </div>
    <div className="dsk" style={{ position: "relative", width: 1440, height: 1106 }}>
      <Enter style={{ position: "absolute", left: 24, top: 94, width: 920 }}><div style={{ fontSize: 24, lineHeight: "28px" }}>{a.statement}</div></Enter>
      <Enter style={{ position: "absolute", left: 24, top: 246, width: 1392, height: 486 }}>
        <div className="rule" style={{ left: 0, top: 0, width: 1392 }} /><div className="tick" style={{ left: 0, top: 0 }} /><div className="tick" style={{ left: 695.5, top: 0 }} />
        <div className="cell" style={{ left: 4, top: 26, width: 688, height: 460 }}><div className="img" style={{ backgroundImage: `url(${i1})` }} /></div>
        <div className="cell" style={{ left: 700, top: 26, width: 688, height: 460 }}><div className="img" style={{ backgroundImage: `url(${i2})` }} /></div>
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

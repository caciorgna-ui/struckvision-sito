import Enter from "@/components/Enter";
import Footer from "@/components/Footer";
import Marquee from "@/components/Marquee";
import { about } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
export default async function About({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params; const a = about[lang];
  return (<>
    <div className="mob-only m-top m-wrap" style={{ paddingBottom: 56 }}>
      <Enter><p className="m-stmt">{a.statement}</p></Enter>
      <Enter delay={0.1}><div className="m-rule" /><div className="m-cell" style={{ aspectRatio: "3 / 2", marginTop: 12 }}><div className="img" style={{ backgroundImage: "url(/img/051.jpg)" }} /></div>
        <div className="m-cell" style={{ aspectRatio: "3 / 2", marginTop: 8 }}><div className="img" style={{ backgroundImage: "url(/img/034.jpg)" }} /></div></Enter>
      <Enter onView><div className="m10 mute" style={{ marginTop: 32 }}>{a.lStudio}</div><p className="t14" style={{ margin: "6px 0 24px" }}>{a.studio}</p>
        <div className="m10 mute">{a.lMethod}</div><p className="t14" style={{ margin: "6px 0 24px" }}>{a.method}</p>
        <div className="m10 mute">{a.lLoc}</div><p className="t14" style={{ margin: "6px 0 0" }}>{a.locations}</p></Enter>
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

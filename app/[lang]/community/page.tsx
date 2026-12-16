import Enter from "@/components/Enter";
import Footer from "@/components/Footer";
import Marquee from "@/components/Marquee";
import { community } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
export default async function Community({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params; const c = community[lang];
  return (<>
    <div className="mob-only m-top m-wrap" style={{ paddingBottom: 56 }}>
      <Enter><p className="m-stmt">{c.p1}</p></Enter>
      <Enter delay={0.1}><div className="m-rule" /><div className="m-cell" style={{ aspectRatio: "690 / 862", marginTop: 12 }}><div className="img" style={{ backgroundImage: "url(/img/146.jpg)" }} /></div></Enter>
      <Enter onView><div className="m10 mute" style={{ marginTop: 32 }}>(COMMUNITY)</div><p className="t14" style={{ margin: "6px 0 24px" }}>{c.p2}</p>
        <div className="m10 mute">(STEAM)</div><p className="t14" style={{ margin: "6px 0 0" }}>{c.p3}</p></Enter>
    </div>
    <div className="dsk" style={{ position: "relative", width: 1440, height: 1254 }}>
      <Enter style={{ position: "absolute", left: 24, top: 94, width: 920 }}><div style={{ fontSize: 32, lineHeight: "36px" }}>{c.p1}</div></Enter>
      <Enter style={{ position: "absolute", left: 24, top: 246, width: 1392, height: 888 }}>
        <div className="rule" style={{ left: 0, top: 0, width: 1392 }} /><div className="tick" style={{ left: 0, top: 0 }} /><div className="tick" style={{ left: 702, top: 0 }} />
        <div className="cell" style={{ left: 0, top: 26, width: 690, height: 862 }}><div className="img" style={{ backgroundImage: "url(/img/146.jpg)" }} /></div>
        <div className="abs m10 mute" style={{ left: 702, top: 26 }}>(COMMUNITY)</div>
        <div className="abs" style={{ left: 702, top: 44, width: 560, fontSize: 14, lineHeight: "18px" }}>{c.p2}</div>
        <div className="abs m10 mute" style={{ left: 702, top: 111 }}>(STEAM)</div>
        <div className="abs" style={{ left: 702, top: 129, width: 560, fontSize: 14, lineHeight: "18px" }}>{c.p3}</div>
      </Enter>
    </div>
    <Footer lang={lang} /><div style={{ height: 28 }} /><Marquee />
  </>);
}

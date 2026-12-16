import Enter from "@/components/Enter";
import { Rule, Cell, FW } from "@/components/Ph";
import Footer from "@/components/Footer";
import Marquee from "@/components/Marquee";
import { getSite } from "@/lib/site";
import type { Lang } from "@/lib/i18n";
export default async function Community({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params; const site = await getSite(); const c = site.community[lang]; const ci = site.communityImg;
  return (<>
    <div className="ph-only" style={{ width: 720, padding: "94px 0 80px" }}>
      <Enter style={{ padding: "0 24px" }}><div style={{ fontSize: 24, lineHeight: "28px" }}>{c.p1}</div></Enter>
      <Enter delay={0.1} style={{ marginTop: 56 }}><Rule h={26 + 839}><Cell w={FW} h={829} src={ci} /></Rule></Enter>
      <Enter onView style={{ padding: "44px 24px 0", width: 584 }}>
        <div className="m10 mute">(COMMUNITY)</div><div style={{ fontSize: 14, lineHeight: "18px", marginTop: 5 }}>{c.p2}</div>
        <div className="m10 mute" style={{ marginTop: 40 }}>(STEAM)</div><div style={{ fontSize: 14, lineHeight: "18px", marginTop: 5 }}>{c.p3}</div>
      </Enter>
    </div>
    <div className="dsk" style={{ position: "relative", width: 1440, height: 1254 }}>
      <Enter style={{ position: "absolute", left: 24, top: 94, width: 920 }}><div style={{ fontSize: 24, lineHeight: "28px" }}>{c.p1}</div></Enter>
      <Enter style={{ position: "absolute", left: 24, top: 246, width: 1392, height: 888 }}>
        <div className="rule" style={{ left: 0, top: 0, width: 1392 }} /><div className="tick" style={{ left: 0, top: 0 }} /><div className="tick" style={{ left: 702, top: 0 }} />
        <div className="cell" style={{ left: 4, top: 26, width: 686, height: 857 }}><div className="img" style={{ backgroundImage: `url(${ci})` }} /></div>
        <div className="abs m10 mute" style={{ left: 702, top: 26 }}>(COMMUNITY)</div>
        <div className="abs" style={{ left: 702, top: 44, width: 560, fontSize: 14, lineHeight: "18px" }}>{c.p2}</div>
        <div className="abs m10 mute" style={{ left: 702, top: 111 }}>(STEAM)</div>
        <div className="abs" style={{ left: 702, top: 129, width: 560, fontSize: 14, lineHeight: "18px" }}>{c.p3}</div>
      </Enter>
    </div>
    <Footer lang={lang} /><div style={{ height: 28 }} /><Marquee />
  </>);
}

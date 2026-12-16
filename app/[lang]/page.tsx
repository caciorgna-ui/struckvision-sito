import Network from "@/components/Network";
import Marquee from "@/components/Marquee";
import Footer from "@/components/Footer";
import Intro from "@/components/Intro";
import MobileNet from "@/components/MobileNet";
import type { Lang } from "@/lib/i18n";
export default async function Home({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (<>
    <Intro />
    <div className="mob-only"><div className="m-intro"><video src="/anim.mp4" autoPlay loop muted playsInline /></div><MobileNet lang={lang} /></div>
    <div className="dsk" style={{ position: "relative", width: 1440, height: 900 }}>
      <video src="/anim.mp4" autoPlay loop muted playsInline className="abs" style={{ left: 545, top: 231, width: 350, height: 438, objectFit: "contain" }} />
    </div>
    <div className="dsk"><Network lang={lang} /></div>
    <Footer lang={lang} />
    <a className="home-mail t14" href="mailto:info@struckvision.com">info@struckvision.com</a>
    <a className="home-ig t14" href="https://www.instagram.com/struckvision" target="_blank">IG</a>
    <div style={{ height: 28 }} />
    <Marquee />
  </>);
}

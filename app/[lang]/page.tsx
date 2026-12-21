import Network from "@/components/Network";
import Marquee from "@/components/Marquee";
import Footer from "@/components/Footer";
import Intro from "@/components/Intro";
import type { Lang } from "@/lib/i18n";
export default async function Home({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (<>
    <Intro />
    <div className="pg-vid home-vid">
      <video src="/anim.mp4" autoPlay loop muted playsInline />
    </div>
    <div className="net-wrap"><Network lang={lang} /></div>
    <Footer lang={lang} />
    <div style={{ height: 28 }} />
    <Marquee />
  </>);
}

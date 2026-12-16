import Network from "@/components/Network";
import Marquee from "@/components/Marquee";
import type { Lang } from "@/lib/i18n";
export default async function Home({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (<>
    <section className="intro"><video src="/anim.mp4" autoPlay loop muted playsInline /></section>
    <Network lang={lang} />
    <Marquee />
  </>);
}

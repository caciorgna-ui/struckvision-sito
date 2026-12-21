import Network from "@/components/Network";
import Footer from "@/components/Footer";
import Intro from "@/components/Intro";
import HomeAnim from "@/components/HomeAnim";
import HomeSnap from "@/components/HomeSnap";
import type { Lang } from "@/lib/i18n";
// Home: animazione (guidata dallo scroll) → grafico (adattato allo schermo) → footer verde.
// Da computer un gesto di scroll porta alla sezione successiva (HomeSnap).
export default async function Home({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (<>
    <Intro />
    <HomeAnim />
    <section id="h-net" className="net-wrap h-net"><Network lang={lang} /></section>
    <Footer lang={lang} />
    <HomeSnap />
  </>);
}

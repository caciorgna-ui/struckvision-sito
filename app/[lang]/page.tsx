import Footer from "@/components/Footer";
import Intro from "@/components/Intro";
import HomeStage from "@/components/HomeStage";
import HomeSnap from "@/components/HomeSnap";
import type { Lang } from "@/lib/i18n";
// Home: scena (animazione guidata dallo scroll → grafico che entra rimpicciolendosi) → footer verde.
// Da computer: nella prima schermata la rotella muove l'animazione; poi un gesto = una sezione (HomeSnap).
export default async function Home({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (<>
    <Intro />
    <HomeStage lang={lang} />
    <Footer lang={lang} />
    <HomeSnap />
  </>);
}

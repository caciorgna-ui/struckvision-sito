import Cards, { MCards } from "@/components/Cards";
import Marquee from "@/components/Marquee";
import Footer from "@/components/Footer";
import type { Lang } from "@/lib/i18n";
export default async function Projects({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (<><div className="mob-only m-top"><MCards lang={lang} /></div><div className="pg-cards" style={{ position: "relative", width: 1440, height: 900 }}><Cards lang={lang} /></div><Footer lang={lang} /><div style={{ height: 28 }} /><Marquee /></>);
}

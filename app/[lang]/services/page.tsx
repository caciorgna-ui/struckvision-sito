import ServiceRows, { MRows } from "@/components/ServiceRows";
import Marquee from "@/components/Marquee";
import Footer from "@/components/Footer";
import type { Lang } from "@/lib/i18n";
export default async function Services({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (<><div className="mob-only"><MRows lang={lang} /></div><div className="pg-srows"><ServiceRows lang={lang} /><div style={{ height: 40 }} /></div><Footer lang={lang} /><div style={{ height: 28 }} /><Marquee /></>);
}

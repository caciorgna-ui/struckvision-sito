import ServiceRows from "@/components/ServiceRows";
import Marquee from "@/components/Marquee";
import Footer from "@/components/Footer";
import type { Lang } from "@/lib/i18n";
export default async function Services({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (<><ServiceRows lang={lang} /><div style={{ height: 40 }} /><Footer lang={lang} /><div style={{ height: 28 }} /><Marquee /></>);
}

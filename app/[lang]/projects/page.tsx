import Slider from "@/components/Slider";
import Marquee from "@/components/Marquee";
import type { Lang } from "@/lib/i18n";
export default async function Projects({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (<><div style={{ minHeight: "calc(100vh - 72px)", display: "flex", alignItems: "center" }}><Slider lang={lang} /></div><Marquee /></>);
}

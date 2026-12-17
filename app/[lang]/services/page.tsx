import ServiceRows, { MRows } from "@/components/ServiceRows";
import Marquee from "@/components/Marquee";
import Footer from "@/components/Footer";
import SlimForm from "@/components/SlimForm";
import type { Lang } from "@/lib/i18n";
export default async function Services({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (<><div className="mob-only"><MRows lang={lang} /></div><div className="pg-srows"><ServiceRows lang={lang} /></div><div className="ph-only" style={{ position: "relative", width: 720, height: 190, marginTop: 72, marginBottom: 72, overflow: "hidden" }}><SlimForm lang={lang} service={lang === "it" ? "un progetto" : "a project"} /></div><Footer lang={lang} /><div style={{ height: 28 }} /><Marquee /></>);
}

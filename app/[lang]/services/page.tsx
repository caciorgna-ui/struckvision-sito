import ServicesList from "@/components/ServicesList";
import type { Lang } from "@/lib/i18n";
export default async function Services({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return <div className="wrap" style={{ paddingTop: 64, paddingBottom: 80 }}><ServicesList lang={lang} /></div>;
}

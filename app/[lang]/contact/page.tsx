import ContactForm from "@/components/ContactForm";
import type { Lang } from "@/lib/i18n";
export default async function Contact({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return <div className="wrap" style={{ paddingTop: 0, paddingBottom: 120 }}><ContactForm lang={lang} /></div>;
}

import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import type { Lang } from "@/lib/i18n";
export default async function Contact({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (<><div style={{ position: "relative", width: 1440, height: 940 }}><ContactForm lang={lang} /></div><Footer lang={lang} /></>);
}

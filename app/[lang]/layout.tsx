import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { isLang, LANGS } from "@/lib/i18n";
export function generateStaticParams() { return LANGS.map((lang) => ({ lang })); }
export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (<><Header lang={lang} /><main>{children}</main><Footer lang={lang} /></>);
}

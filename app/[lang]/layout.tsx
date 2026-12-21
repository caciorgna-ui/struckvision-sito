import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Cursor from "@/components/Cursor";
import { isLang, LANGS } from "@/lib/i18n";
import { getSite } from "@/lib/site";
import { SiteProvider } from "@/components/SiteData";
export function generateStaticParams() { return LANGS.map((lang) => ({ lang })); }
export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params; if (!isLang(lang)) notFound();
  const site = await getSite();
  return (<SiteProvider site={site}><Header lang={lang} />{children}<Cursor /></SiteProvider>);
}

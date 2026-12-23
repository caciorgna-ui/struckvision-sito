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
  // .pgw: contenitore della pagina, che l'intro fa salire dal basso quando il nero esce (come nel vecchio sito)
  return (<SiteProvider site={site}><div className="pgw"><Header lang={lang} />{children}</div><Cursor /></SiteProvider>);
}

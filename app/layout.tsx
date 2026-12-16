import "./globals.css";
import type { Metadata, Viewport } from "next";
import TouchHover from "@/components/TouchHover";
export const metadata: Metadata = { title: "Struck Vision", description: "Some people like it, others feel struck!", robots: { index: false, follow: false } };
// Su telefono e tablet la pagina viene impaginata a 1440 px (come il desktop) e il browser la riproporziona allo schermo.
export const viewport: Viewport = { width: 1440, initialScale: undefined };
// Sui browser desktop il meta viewport è ignorato: lì scaliamo con zoom = larghezza finestra / 1440.
const ZOOM = `(function(){function z(){var w=window.innerWidth,s=w/1440;document.body.style.zoom=s;var r=document.documentElement.style;r.setProperty('--vh',(window.innerHeight/s)+'px');r.setProperty('--z',s);}z();window.addEventListener('resize',z);})();`;
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body><script dangerouslySetInnerHTML={{ __html: ZOOM }} />{children}<TouchHover /></body></html>);
}

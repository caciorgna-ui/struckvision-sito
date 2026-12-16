import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Struck Vision", description: "Some people like it, others feel struck!", robots: { index: false, follow: false } };
const ZOOM = `(function(){function z(){var s=window.innerWidth/1440;document.body.style.zoom=s;document.documentElement.style.setProperty('--vh',(window.innerHeight/s)+'px');}z();window.addEventListener('resize',z);})();`;
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body><script dangerouslySetInnerHTML={{ __html: ZOOM }} />{children}</body></html>);
}

import "./globals.css";
import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import TouchHover from "@/components/TouchHover";
export const metadata: Metadata = { title: "Struck Vision", description: "Some people like it, others feel struck!", robots: { index: false, follow: false } };
// Tablet: pagina impaginata a 1440 px come il desktop. Smartphone: impaginata a 720 px (metà desktop) con i blocchi uno sotto l'altro.
export async function generateViewport(): Promise<Viewport> {
  const ua = (await headers()).get("user-agent") || "";
  const phone = /iPhone|iPod|Android.+Mobile|Windows Phone|Mobile Safari(?!.*iPad)/i.test(ua) && !/iPad|Tablet/i.test(ua);
  return { width: phone ? 720 : 1440, initialScale: undefined };
}
const ZOOM = `(function(){var d=document.documentElement;if(location.pathname.indexOf('/admin')===0){d.classList.add('studio');return;}var m=document.querySelector('meta[name=viewport]'),ph=!!(m&&/width=720/.test(m.getAttribute('content')||''));
if(ph)d.classList.add('ph');
function z(){var w=window.innerWidth,s=ph?1:w/1440;document.body.style.zoom=s;d.style.setProperty('--vh',(window.innerHeight/s)+'px');d.style.setProperty('--z',s);d.style.setProperty('--nz',Math.min(1,(window.innerHeight/s-104)/1100));}
z();window.addEventListener('resize',z);})();`;
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body><script dangerouslySetInnerHTML={{ __html: ZOOM }} />{children}<TouchHover /></body></html>);
}

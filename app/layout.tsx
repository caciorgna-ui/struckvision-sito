import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Struck Vision", description: "Some people like it, others feel struck!", robots: { index: false, follow: false } };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}

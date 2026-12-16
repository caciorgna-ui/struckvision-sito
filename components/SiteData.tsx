"use client";
import { createContext, useContext } from "react";
import type { Site } from "@/lib/site";
// I contenuti (dal pannello) arrivano ai componenti interattivi da qui
const Ctx = createContext<Site | null>(null);
export function SiteProvider({ site, children }: { site: Site; children: React.ReactNode }) { return <Ctx.Provider value={site}>{children}</Ctx.Provider>; }
export function useSite(): Site { const s = useContext(Ctx); if (!s) throw new Error("SiteProvider mancante"); return s; }

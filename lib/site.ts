import "server-only";
import { cache } from "react";
import { createClient } from "next-sanity";
import raw from "./content.json";
import { projects as fallbackProjects, services as fallbackServices, type Project, type Service } from "./content";
import { CARDS } from "@/lib/cards";
import { NET_IMG } from "./net";
import { projectId, dataset, apiVersion } from "@/sanity/env";
import type { Lang } from "./i18n";

// Tutti i contenuti del sito: dal pannello Sanity (struckvision.com/admin) se ci sono, altrimenti dai dati di partenza
export type SiteProject = Project & { card: { img: string | null; size: string; pos: string; svc: string }; net: string | null; vids?: (string | null)[] };
export type Site = {
  projects: SiteProject[]; services: Service[];
  about: Record<Lang, Record<string, string>>; aboutImgs: string[];
  community: Record<Lang, { p1: string; p2: string; p3: string }>; communityImg: string; fromCms: boolean;
};
const C = raw as any;
const pad = (n: number) => String(n).padStart(2, "0");
const svcLabel = (s: string[]) => (s.length > 4 ? [...s.slice(0, 4), "and more"] : s).join(" // ");

function fallback(): Site {
  return {
    projects: fallbackProjects.map((p) => { const c = CARDS.find((x) => x[0] === p.slug); const n = NET_IMG[p.name];
      const card = c && c[1] ? { img: `/img/${c[1]}.jpg`, size: `150% ${100 / c[2]}%`, pos: `50% ${c[2] < 1 ? (c[3] / (1 - c[2])) * 100 : 50}%`, svc: c[4] } : { img: null, size: "cover", pos: "50% 50%", svc: c?.[4] || "" };
      return { ...p, card, net: n ? `/img/${n}.jpg` : null }; }),
    services: fallbackServices, about: C.about, aboutImgs: C.aboutImgs, community: C.community, communityImg: C.communityImg, fromCms: false,
  };
}

const client = createClient({ projectId, dataset, apiVersion, useCdn: true });
const Q = `{
  "projects": *[_type=="project" && pubblicato != false] | order(coalesce(ordine, 999) asc, _createdAt asc){
    title, "slug": slug.current, servizi, cliente, anno, luogo, sottotitolo, descrizione, citazione, didascalia, testoCliente,
    "cop": copertina{ "url": asset->url, hotspot }, "mini": miniatura.asset->url, "hero": hero.asset->url,
    "foto": foto[].asset->url, "tex": texture.asset->url, "anello": anello[].asset->url, "video": video[]{ cella, "url": file.asset->url } },
  "services": *[_type=="service"] | order(coalesce(ordine, 999) asc){ title, "slug": slug.current, descrizione,
    "clienti": clienti[]{ "name": progetto->title, "pub": progetto->pubblicato, "img": foto.asset->url } },
  "about": *[_id=="about"][0]{ statement, studio, method, locations, "f1": foto1.asset->url, "f2": foto2.asset->url },
  "community": *[_id=="community"][0]{ p1, p2, p3, "f": foto.asset->url }
}`;
const LOCAL: Record<string, { hero: string; cop: string; mini: string }> = { impresoft: { hero: "/img/impresoft/hero.jpg", cop: "/img/impresoft/cover.jpg", mini: "/img/impresoft/mini.jpg" } };
const im = (u: string | null | undefined, w = 1800) => (u ? `${u}?w=${w}&auto=format&q=80` : null);
type BI = { it?: string; en?: string } | null | undefined;
const t = (b: BI, l: Lang) => (b?.[l] || b?.it || "");

export const getSite = cache(async (): Promise<Site> => {
  try {
    const d: any = await client.fetch(Q, {}, { next: { revalidate: 20 } });
    if (!d?.projects?.length) return fallback();
    const base = fallback();
    const projects: SiteProject[] = d.projects.filter((p: any) => p.slug && p.title).map((p: any, i: number) => {
      const num = pad(i + 1), services: string[] = p.servizi || [];
      const txt = (l: Lang) => ({ desc: t(p.descrizione, l), client: p.cliente || p.title.toUpperCase(), subtitle: t(p.sottotitolo, l), services: services.join(", ").toUpperCase(),
        location: p.luogo || "—", year: p.anno || "—", num, quote: t(p.citazione, l), reality: t(p.testoCliente, l), sideSub: t(p.didascalia, l) });
      const hs = p.cop?.hotspot;
      const L = LOCAL[p.slug as string];  // immagini del sito per progetti senza foto nel pannello
      const vids: (string | null)[] = [null, null, null, null, null];  // video caricati nel pannello: uno per cella 01–05
      for (const v of p.video || []) if (v?.url && v.cella >= 1 && v.cella <= 5) vids[v.cella - 1] = v.url;
      return { slug: p.slug, name: p.title, vids, num, services, hero: im(p.hero) || L?.hero || null, main: (p.foto || []).map((u: string) => im(u)), tex: im(p.tex, 1400), ring: (p.anello || []).map((u: string) => im(u, 400)),
        en: txt("en"), it: txt("it"),
        card: { img: im(p.cop?.url, 1200) || L?.cop || null, size: "cover", pos: hs ? `${hs.x * 100}% ${hs.y * 100}%` : "50% 50%", svc: svcLabel(services) },
        net: im(p.mini || p.cop?.url, 160) || L?.mini || null };
    });
    const services: Service[] = d.services?.length ? d.services.map((s: any, i: number) => ({ slug: s.slug, num: pad(i + 1), title: s.title, desc: { it: t(s.descrizione, "it"), en: t(s.descrizione, "en") },
      clients: (s.clienti || []).filter((c: any) => c.name && c.pub !== false).map((c: any) => ({ name: c.name, img: im(c.img, 900) })) })) : base.services;
    const ab = d.about, cm = d.community;
    const about = ab ? (["it", "en"] as Lang[]).reduce((o, l) => ({ ...o, [l]: { ...C.about[l], statement: t(ab.statement, l), studio: t(ab.studio, l), method: t(ab.method, l), locations: t(ab.locations, l) } }), {} as Site["about"]) : base.about;
    const community = cm ? (["it", "en"] as Lang[]).reduce((o, l) => ({ ...o, [l]: { p1: t(cm.p1, l), p2: t(cm.p2, l), p3: t(cm.p3, l) } }), {} as Site["community"]) : base.community;
    return { projects, services, about, aboutImgs: ab ? [im(ab.f1) || base.aboutImgs[0], im(ab.f2) || base.aboutImgs[1]] : base.aboutImgs,
      community, communityImg: (cm && im(cm.f)) || base.communityImg, fromCms: true };
  } catch { return fallback(); }
});
export const findProject = (s: Site, slug: string) => s.projects.find((p) => p.slug === slug);
export const findService = (s: Site, slug: string) => s.services.find((p) => p.slug === slug);
export const projectSlug = (s: Site, name: string) => s.projects.find((p) => p.name.toLowerCase() === name.toLowerCase())?.slug;

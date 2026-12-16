import raw from "./content.json";
import type { Lang } from "./i18n";
export type PText = { desc: string; client: string; subtitle: string; services: string; location: string; year: string; num: string; quote: string; reality: string; sideSub: string };
export type Project = { slug: string; name: string; num: string; services: string[]; hero: string | null; main: (string | null)[]; tex: string | null; ring: (string | null)[]; en: PText; it: PText };
export type Service = { slug: string; num: string; title: string; desc: Record<Lang, string>; clients: { name: string; img: string | null }[] };
const C = raw as any;
// Progetti sospesi (senza foto): restano nei dati ma non compaiono nel sito. Per ripubblicarli, toglierli da questa lista.
export const HIDDEN_PROJECTS = ["impresoft", "fiorin-fiorello-x-sease"];
const pad = (n: number) => String(n).padStart(2, "0");
export const projects: Project[] = (C.projects as Project[]).filter((p) => !HIDDEN_PROJECTS.includes(p.slug))
  .map((p, i) => ({ ...p, num: pad(i + 1), en: { ...p.en, num: pad(i + 1) }, it: { ...p.it, num: pad(i + 1) } }));
export const services: Service[] = C.services;
export const about = C.about as Record<Lang, Record<string, string>>;
export const aboutImgs: string[] = C.aboutImgs;
export const community = C.community as Record<Lang, { p1: string; p2: string; p3: string }>;
export const communityImg: string = C.communityImg;
export const menuImg: string = C.menuImg;
export const form = C.form as Record<Lang, Record<string, any>>;
export const svcForm = C.svcForm as Record<Lang, Record<string, string>>;
export const projectBySlug = (s: string) => projects.find((p) => p.slug === s);
export const serviceBySlug = (s: string) => services.find((p) => p.slug === s);
export const serviceSlugByTitle = (t: string) => services.find((s) => s.title.toLowerCase() === t.toLowerCase())?.slug;
export const projectSlugByName = (n: string) => projects.find((p) => p.name.toLowerCase() === n.toLowerCase())?.slug;
export const cover = (p: Project) => p.main.find(Boolean) || p.hero;

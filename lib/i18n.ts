export type Lang = "en" | "it";
export const LANGS: Lang[] = ["en", "it"];
export const isLang = (l: string): l is Lang => l === "en" || l === "it";
export const T = {
  en: { about: "About", services: "Services", projects: "Projects", community: "Community", work: "Work with us",
        tagline: "Some people like it, others feel struck!", index: "Index", studios: "Studios", contact: "Contact",
        client: "Client:", services_: "Services:", year: "Year:", location: "Location:", details: "Details",
        n: "N°", title: "Title", service: "Service", yr: "Year", subtitle: "Subtitle", description: "Description",
        andMore: "and more", back: "← Back to projects", contactCta: "Let's talk about your project" },
  it: { about: "About", services: "Servizi", projects: "Progetti", community: "Community", work: "Lavora con noi",
        tagline: "Some people like it, others feel struck!", index: "Indice", studios: "Sedi", contact: "Contatti",
        client: "Cliente:", services_: "Servizi:", year: "Anno:", location: "Luogo:", details: "Dettagli",
        n: "N°", title: "Titolo", service: "Servizio", yr: "Anno", subtitle: "Sottotitolo", description: "Descrizione",
        andMore: "e altro", back: "← Torna ai progetti", contactCta: "Parliamo del tuo progetto" },
} as const;

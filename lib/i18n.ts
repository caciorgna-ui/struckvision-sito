export type Lang = "en" | "it";
export const LANGS: Lang[] = ["en", "it"];
export const isLang = (l: string): l is Lang => l === "en" || l === "it";
export const T = {
  en: { about: "About", services: "Services", projects: "Projects", community: "Community", work: "Work with us", index: "INDEX", studios: "STUDIOS", contact: "CONTACT",
        client: "Client:", services_: "Services:", year: "Year:", location: "Location:", details: "DETAILS", n: "N°", title: "TITLE", service: "SERVICE", yr: "YEAR",
        kClient: "CLIENT", kSub: "SUBTITLE", kSvc: "SERVICES", kDesc: "DESCRIPTION", kLoc: "LOCATION", clientC: "Client:", reset: "← All connections", serviceK: "SERVICE" },
  it: { about: "Chi siamo", services: "Servizi", projects: "Progetti", community: "Community", work: "Lavora con noi", index: "INDICE", studios: "STUDI", contact: "CONTATTI",
        client: "Cliente:", services_: "Servizi:", year: "Anno:", location: "Luogo:", details: "DETTAGLI", n: "N°", title: "TITOLO", service: "SERVIZIO", yr: "ANNO",
        kClient: "CLIENTE", kSub: "SOTTOTITOLO", kSvc: "SERVIZI", kDesc: "DESCRIZIONE", kLoc: "LUOGO", clientC: "Cliente:", reset: "← Tutte le connessioni", serviceK: "SERVIZIO" },
} as const;

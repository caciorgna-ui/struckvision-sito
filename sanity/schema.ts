import { defineArrayMember, defineField, defineType } from "sanity";

export const SERVIZI = ["Art Direction", "Production", "Identity", "Website", "Social Media", "Product Development", "Visual Merchandising", "Events"];

// testo in due lingue
const bi = (name: string, title: string, rows = 1, description?: string) => defineField({
  name, title, type: "object", description, options: { columns: 2 },
  fields: [
    defineField({ name: "it", title: "Italiano", type: rows > 1 ? "text" : "string", ...(rows > 1 ? { rows } : {}) }),
    defineField({ name: "en", title: "English", type: rows > 1 ? "text" : "string", ...(rows > 1 ? { rows } : {}) }),
  ],
});
const img = (name: string, title: string, description?: string) => defineField({ name, title, type: "image", description, options: { hotspot: true } });

export const project = defineType({
  name: "project", title: "Progetti", type: "document",
  groups: [{ name: "info", title: "Scheda", default: true }, { name: "testi", title: "Testi" }, { name: "foto", title: "Foto" }],
  fields: [
    defineField({ name: "title", title: "Nome progetto", type: "string", group: "info", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Indirizzo pagina", type: "slug", group: "info", options: { source: "title" }, validation: (r) => r.required(), description: "Es. saucony → struckvision.com/it/projects/saucony" }),
    defineField({ name: "pubblicato", title: "Pubblicato", type: "boolean", group: "info", initialValue: true, description: "Spento = progetto sospeso: non compare nel sito ma resta salvato" }),
    defineField({ name: "ordine", title: "Ordine", type: "number", group: "info", description: "Numero più basso = prima posizione (slider, schema, numerazione 01, 02…)" }),
    defineField({ name: "servizi", title: "Servizi", type: "array", group: "info", of: [defineArrayMember({ type: "string" })], options: { list: SERVIZI.map((s) => ({ title: s, value: s })), layout: "grid" } }),
    defineField({ name: "cliente", title: "Cliente (scheda)", type: "string", group: "info", description: "Come compare nella scheda, in maiuscolo. Es. SAUCONY" }),
    defineField({ name: "anno", title: "Anno", type: "string", group: "info" }),
    defineField({ name: "luogo", title: "Luogo", type: "string", group: "info" }),
    bi("sottotitolo", "Sottotitolo (scheda)", 1, "Es. WORKSHOP × MOKU STORE"),
    bi("descrizione", "Descrizione", 4, "Testo sulla foto grande e nella scheda"),
    bi("citazione", "Citazione", 3, "Testo nel blocco scuro tra le foto"),
    bi("didascalia", "Didascalia sotto la citazione", 1, "Es. Workshop × Moku Store"),
    bi("testoCliente", "Testo «Cliente:»", 3, "Breve presentazione del cliente, accanto all'ultima foto"),
    img("copertina", "Foto della card (pagina Progetti)", "Usa il punto focale per scegliere cosa resta al centro della card"),
    img("miniatura", "Foto nello schema in home", "Facoltativa: se vuota usa la foto della card"),
    img("hero", "Foto grande in apertura", "Compare velata, sotto la griglia di pallini"),
    defineField({ name: "foto", title: "Foto del progetto (01–05)", type: "array", group: "foto", of: [defineArrayMember({ type: "image", options: { hotspot: true } })], validation: (r) => r.max(5) }),
    defineField({ name: "video", title: "Video del progetto", type: "array", group: "foto", validation: (r) => r.max(5),
      description: "Facoltativi. Ogni video prende il posto della foto nella cella scelta (01–05). Formato MP4, consigliato 16:9 per 01–02 e verticale per 03–05, meglio sotto i 20 MB.",
      of: [defineArrayMember({ type: "object", name: "videoCella", fields: [
        defineField({ name: "cella", title: "Cella", type: "number", options: { list: [1, 2, 3, 4, 5].map((n) => ({ title: `0${n}`, value: n })), layout: "radio", direction: "horizontal" }, validation: (r) => r.required() }),
        defineField({ name: "file", title: "File video", type: "file", options: { accept: "video/mp4,video/webm,video/quicktime" }, validation: (r) => r.required() }),
      ], preview: { select: { cella: "cella", name: "file.asset.originalFilename" }, prepare: ({ cella, name }) => ({ title: `Cella 0${cella || "?"}`, subtitle: name || "nessun file" }) } })] }),
    img("texture", "Texture (blocco citazione)"),
    defineField({ name: "anello", title: "Anello di foto (fino a 11)", type: "array", group: "foto", of: [defineArrayMember({ type: "image" })], validation: (r) => r.max(11) }),
  ].map((f) => ("group" in f ? f : { ...f, group: ["copertina", "miniatura", "hero", "texture"].includes(f.name) ? "foto" : "testi" })),
  orderings: [{ title: "Ordine", name: "ordine", by: [{ field: "ordine", direction: "asc" }] }],
  preview: { select: { title: "title", sub: "servizi", media: "copertina", on: "pubblicato" }, prepare: ({ title, sub, media, on }) => ({ title: (on === false ? "⏸ " : "") + title, subtitle: (sub || []).join(" · "), media }) },
});

export const service = defineType({
  name: "service", title: "Servizi", type: "document",
  fields: [
    defineField({ name: "title", title: "Nome servizio", type: "string", options: { list: SERVIZI }, validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Indirizzo pagina", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "ordine", title: "Ordine", type: "number" }),
    bi("descrizione", "Descrizione", 6),
    defineField({ name: "clienti", title: "Clienti mostrati nella pagina", type: "array", of: [defineArrayMember({ type: "object", name: "cliente", fields: [
      defineField({ name: "progetto", title: "Progetto", type: "reference", to: [{ type: "project" }] }),
      defineField({ name: "foto", title: "Foto", type: "image", options: { hotspot: true } }),
    ], preview: { select: { title: "progetto.title", media: "foto" } } })] }),
  ],
  orderings: [{ title: "Ordine", name: "ordine", by: [{ field: "ordine", direction: "asc" }] }],
});

export const about = defineType({
  name: "about", title: "Chi siamo", type: "document",
  fields: [bi("statement", "Frase d'apertura", 3), bi("studio", "Studio", 6), bi("method", "Metodo", 6), bi("locations", "Sedi", 3),
    img("foto1", "Foto sinistra"), img("foto2", "Foto destra")],
  preview: { prepare: () => ({ title: "Chi siamo" }) },
});

export const community = defineType({
  name: "community", title: "Community", type: "document",
  fields: [bi("p1", "Frase d'apertura", 3), bi("p2", "(Community)", 6), bi("p3", "(Steam)", 6), img("foto", "Foto")],
  preview: { prepare: () => ({ title: "Community" }) },
});

export const schemaTypes = [project, service, about, community];

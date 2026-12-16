"use client";
import { useState } from "react";
import { definePlugin, useClient } from "sanity";
import { Box, Button, Card, Code, Stack, Text } from "@sanity/ui";
import raw from "../lib/content.json";
import { CARDS } from "../lib/cards";
import { NET_IMG } from "../lib/net";
import { apiVersion } from "./env";

// Strumento "Importa sito": copia nel CMS i contenuti e le foto che il sito usa oggi (una volta sola, poi si gestisce tutto dai form)
const HIDDEN = ["impresoft", "fiorin-fiorello-x-sease"];
type Ref = { _type: "image"; asset: { _type: "reference"; _ref: string }; hotspot?: Record<string, number> };
const key = () => Math.random().toString(36).slice(2, 12);

function ImportView() {
  const client = useClient({ apiVersion });
  const [log, setLog] = useState<string[]>([]); const [busy, setBusy] = useState(false);
  const say = (s: string) => setLog((l) => [...l, s]);
  const cache = new Map<string, string>();
  const up = async (path?: string | null): Promise<Ref | undefined> => {
    if (!path) return undefined;
    if (!cache.has(path)) { const blob = await (await fetch(path)).blob(); const a = await client.assets.upload("image", blob, { filename: path.split("/").pop() }); cache.set(path, a._id); }
    return { _type: "image", asset: { _type: "reference", _ref: cache.get(path)! } };
  };
  const run = async () => {
    setBusy(true); setLog([]);
    try {
      const C = raw as any;
      for (const [i, p] of (C.projects as any[]).entries()) {
        say(`Progetto ${i + 1}/${C.projects.length}: ${p.name}…`);
        const card = CARDS.find((c) => c[0] === p.slug); const net = NET_IMG[p.name];
        const cop = card?.[1] ? await up(`/img/${card[1]}.jpg`) : await up(p.hero);
        if (cop && card) { const [, , sy, ty] = card; cop.hotspot = { x: 0.5, y: sy < 1 ? ty / (1 - sy) : 0.5, width: 1, height: 1 }; }
        const bi = (k: string) => ({ it: p.it[k] || "", en: p.en[k] || "" });
        await client.createOrReplace({
          _id: `project-${p.slug}`, _type: "project", title: p.name, slug: { _type: "slug", current: p.slug }, pubblicato: !HIDDEN.includes(p.slug), ordine: i + 1,
          servizi: p.services, cliente: p.it.client, anno: p.it.year === "—" ? "" : p.it.year, luogo: p.it.location === "—" ? "" : p.it.location,
          sottotitolo: bi("subtitle"), descrizione: bi("desc"), citazione: bi("quote"), didascalia: bi("sideSub"), testoCliente: bi("reality"),
          copertina: cop, miniatura: net ? await up(`/img/${net}.jpg`) : undefined, hero: await up(p.hero),
          foto: (await Promise.all((p.main as (string | null)[]).filter(Boolean).map(up))).map((r) => ({ ...r!, _key: key() })),
          texture: await up(p.tex),
          anello: (await Promise.all((p.ring as (string | null)[]).filter(Boolean).map(up))).map((r) => ({ ...r!, _key: key() })),
        });
      }
      for (const [i, s] of (C.services as any[]).entries()) {
        say(`Servizio ${s.title}…`);
        const clienti = [];
        for (const c of s.clients) { const pr = (C.projects as any[]).find((p) => p.name.toLowerCase() === c.name.toLowerCase());
          clienti.push({ _key: key(), _type: "cliente", progetto: pr ? { _type: "reference", _ref: `project-${pr.slug}` } : undefined, foto: await up(c.img) }); }
        await client.createOrReplace({ _id: `service-${s.slug}`, _type: "service", title: s.title, slug: { _type: "slug", current: s.slug }, ordine: i + 1, descrizione: { it: s.desc.it, en: s.desc.en }, clienti });
      }
      say("Chi siamo e Community…");
      const ab = (k: string) => ({ it: C.about.it[k], en: C.about.en[k] });
      await client.createOrReplace({ _id: "about", _type: "about", statement: ab("statement"), studio: ab("studio"), method: ab("method"), locations: ab("locations"), foto1: await up("/img/051.jpg"), foto2: await up("/img/034.jpg") });
      const cm = (k: string) => ({ it: C.community.it[k], en: C.community.en[k] });
      await client.createOrReplace({ _id: "community", _type: "community", p1: cm("p1"), p2: cm("p2"), p3: cm("p3"), foto: await up("/img/146.jpg") });
      say(`Fatto: ${C.projects.length} progetti, ${C.services.length} servizi, ${cache.size} foto caricate. Ora il sito legge i contenuti da qui.`);
    } catch (e: any) { say("Errore: " + (e?.message || String(e))); }
    setBusy(false);
  };
  return (<Box padding={5} style={{ maxWidth: 720 }}><Stack space={4}>
    <Text size={3} weight="semibold">Importa i contenuti del sito</Text>
    <Text muted>Copia nel pannello tutti i progetti, i servizi, Chi siamo e Community con le loro foto, come sono adesso sul sito. Va fatto una volta sola; rifarlo sovrascrive le modifiche fatte qui.</Text>
    <Box><Button text={busy ? "Importazione in corso…" : "Importa"} tone="primary" disabled={busy} onClick={run} /></Box>
    {log.length > 0 && <Card padding={3} tone="transparent" border><Code size={1}>{log.join("\n")}</Code></Card>}
  </Stack></Box>);
}
export const importTool = definePlugin({ name: "importa-sito", tools: [{ name: "importa", title: "Importa sito", component: ImportView }] });

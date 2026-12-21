import { notFound } from "next/navigation";
import Ring from "@/components/Ring";
import Footer from "@/components/Footer";
import { Rule, Cell as PCell, W, FW } from "@/components/Ph";
import { projects } from "@/lib/content";
import { getSite, findProject } from "@/lib/site";
import VMedia from "@/components/VMedia";
import { LANGS, T, type Lang } from "@/lib/i18n";
export function generateStaticParams() { return LANGS.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug }))); }
const COLS = [24, 198, 372, 546, 720, 894, 1068, 1242, 1410], ROWS = [32, 188, 344, 500, 656, 812];
const Cell = ({ n, x, y, w, h, src, lx, v }: { n: string; x: number; y: number; w: number; h: number; src?: string | null; lx: number; v?: string }) => (<>
  <div className="abs t13m" style={{ left: lx, top: y - 20 }}>{n}</div>
  <div className="cell" style={{ left: x, top: y, width: w, height: h }}>{v ? <VMedia src={v} /> : src && <div className="img" style={{ backgroundImage: `url(${src})` }} />}</div></>);
// Impresoft: stesse posizioni delle foto, con le animazioni (16:9 nelle celle larghe, 3:4 in quelle alte)
// Regola: nelle parti sfocate (foto in apertura e blocco citazione) solo immagini ferme, mai video
const VIDS: Record<string, { c: string[]; q: string; ring: string[] }> = {
  impresoft: { c: ["r/01", "r/02", "r/03", "r/04", "r/05"],  // racconto: più animazioni per cella, da schizzo a contorno a immagine piena
    q: "w/07",  // fondo scuro: il testo bianco si legge meglio
    ring: ["01", "03", "05", "09", "10", "12", "15", "17", "19", "w/11", "w/14"].map((n) => `/video/impresoft/${n}.mp4`) },  // anello finale: le altre 11 animazioni, in movimento
};
export default async function ProjectPage({ params }: { params: Promise<{ lang: Lang; slug: string }> }) {
  const { lang, slug } = await params; const p = findProject(await getSite(), slug); if (!p) notFound();
  const x = p[lang], t = T[lang]; const m = p.main; const ring = p.ring.filter(Boolean) as string[];
  const labels: [number, number, string, string, number][] = [[198, 50, t.client, x.client, 300], [1068, 206, t.services_, x.services, 330], [24, 674, t.year, x.year, 300], [894, 674, t.location, x.location, 300]];
  const FP = 1207;
  const V = VIDS[p.slug]; const vc = (i: number) => V?.c[i] || p.vids?.[i] || undefined;  // prima i video di Impresoft, poi quelli caricati nel pannello
  if (V && ring.length === 0) ring.push(...V.ring);
  const endD = 3847;
  const heroEl = (style?: React.CSSProperties) => (<section className="hero" style={style}>
        {p.hero && <div className="foto" style={{ backgroundImage: `url(${p.hero})` }} />}
        <div className="diff">
          {COLS.flatMap((cx) => ROWS.map((cy) => <span key={cx + "-" + cy} className="pt" style={{ left: cx + 1.5, top: cy + 1.5 }} />))}
          {labels.map(([lx, ly, l, v, w]) => <div key={l} className="lab" style={{ left: lx, top: ly, width: w }}><div className="e">{l}</div><div className="v">{v}</div></div>)}
          <div className="abs" style={{ left: 1156, top: 368, width: 300 }}><span className="abs m10" style={{ left: 0, top: 2 }}>N°{x.num}</span><div className="abs t13" style={{ left: 44, top: 0, width: 216 }}>{x.desc}</div></div>
        </div>
      </section>);
  const hero = heroEl();
  const mrows = [[t.kClient, x.client], [t.kSub, x.subtitle], [t.kSvc, x.services], [t.kDesc, x.desc.toUpperCase()], [t.kLoc, x.location]];
  return (<>
  <div className="ph-only pj" style={{ width: 720 }}>
    {/* Hero: stesso blocco del desktop, riproporzionato a metà */}
    <div style={{ position: "relative", height: 502, overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 144, zoom: 0.5 }}>{heroEl({ top: 0 })}</div></div>
    <div>
      {/* Scheda: stessa del desktop, resta fissa in alto mentre scorri le foto */}
      <div className="scheda" style={{ width: 720, marginTop: 0 }}>
        {[[24, 70, t.n, x.num], [114, 140, t.title, x.client], [274, 230, t.service, (x.services.split(",")[0] || "—").trim()], [524, 90, t.yr, x.year]].map(([lx, w, k, v]) => (<div key={k as string}>
          <div className="chip" style={{ left: lx as number, top: 80, width: w as number, height: 16 }} /><div className="abs m10" style={{ left: (lx as number) + 4, top: 83 }}>{k}</div>
          <div className="abs m10" style={{ left: (lx as number) + 4, top: 105, zIndex: 1 }}>{v}</div></div>))}
        <div className="abs" style={{ left: 24, top: 102, width: 672, height: 16, background: "var(--g2)" }} />
        <div className="abs m10 g9" style={{ left: 24, top: 132 }}>{t.details}</div>
        {[[150, t.kClient, x.client], [165, t.kSub, x.subtitle], [180, t.kSvc, x.services], [195, t.kDesc, x.desc.toUpperCase()]].map(([y, k, v]) => (<div key={k as string}>
          <div className="abs m10" style={{ left: 24, top: y as number }}>{k}</div><div className="abs m10" style={{ left: 114, top: y as number, width: 560 }}>{v}</div></div>))}
        <div className="abs m10" style={{ left: 24, top: 222 + Math.max(0, Math.ceil(x.desc.length / 95) - 2) * 13 }}>{t.kLoc}</div>
        <div className="abs m10" style={{ left: 114, top: 222 + Math.max(0, Math.ceil(x.desc.length / 95) - 2) * 13 }}>{x.location}</div>
      </div>
      {/* Foto: composizione su 4 colonne (0 · 171 · 342 · 513), con vuoti e sfalsamenti come nel desktop */}
      <div style={{ paddingTop: 24 }}>
        <Rule h={26 + 390}><PCell n="01" w={FW} h={390} src={m[0]} v={vc(0)} /></Rule>
        <Rule ticks={[0, 168]} h={26 + 291 + 40}><PCell n="02" x={168} w={496} h={291} src={m[1] || m[0]} v={vc(1)} /></Rule>
        <Rule h={8 + 352 + 120}>
          <div className="abs" style={{ left: 4, top: 8, width: FW, height: 348, background: "#333", overflow: "hidden" }}>
            {V && <div className="abs" style={{ inset: -40, backgroundImage: `url(/video/impresoft/${V.q.split("/")[0]}/p/${V.q.split("/")[1]}.jpg)`, backgroundSize: "cover", backgroundPosition: "50% 50%", filter: "blur(24px) grayscale(1)" }} />}
            {!V && p.tex && <div className="abs" style={{ left: -40, top: -40, width: W + 80, height: 432, backgroundImage: `url(${p.tex})`, backgroundSize: "150%", backgroundPosition: "50% 50%", filter: "blur(24px) grayscale(1)" }} />}
            <div className="abs" style={{ inset: 0, background: "rgba(0,0,0,.42)" }} />
            <div className="abs t14" style={{ left: 40, top: 160, width: W - 80, textAlign: "center", color: "#fff", whiteSpace: "pre-line" }}>{x.quote}</div>
          </div>
          <div className="abs t13m up" style={{ left: 340, top: 368 }}>{x.client}</div>
          <div className="abs t13" style={{ left: 340, top: 386, width: 328, color: "#737373" }}>{x.sideSub}</div>
        </Rule>
        <Rule ticks={[0, 336]} h={26 + 160 + 449 + 40}><PCell n="03" w={328} h={449} src={m[2] || m[0]} v={vc(2)} /><PCell n="04" x={336} y={160} w={328} h={449} src={m[3] || m[0]} v={vc(3)} /></Rule>
        <Rule ticks={[0, 168, 504]} h={26 + 449 + 40}>
          <div className="abs t13m" style={{ left: 4, top: 6 }}>{t.clientC}</div>
          <div className="abs t14 mute" style={{ left: 4, top: 24, width: 156 }}>{x.reality}</div>
          <PCell n="05" x={168} w={328} h={449} src={m[4] || m[0]} v={vc(4)} /></Rule>
      </div>
    </div>
    {/* Anello di foto: stesso blocco del desktop, riproporzionato */}
    <Rule h={40} mb={0}>
      <div className="abs t14 up" style={{ left: 0, top: 14 }}>{x.client}</div>
      <div className="abs t14" style={{ left: 0, top: 14, width: W, textAlign: "center" }}>{x.year === "—" ? "" : x.year}</div>
      <div className="abs t14" style={{ left: 336, top: 14, width: 336, textAlign: "right" }}>{p.services.join(", ")}</div>
    </Rule>
    <div style={{ position: "relative", height: 600, overflow: "hidden" }}><div style={{ position: "absolute", left: -240, top: -60, width: 1440, height: 900, zoom: 0.75 }}>{/* anello +50% rispetto a prima, centrato */}
      <section className="ring" style={{ top: 0 }}>{ring.length > 0 && <Ring imgs={ring} />}</section></div></div>
  </div>
  <div className="dsk" style={{ position: "relative", width: 1440, height: `calc(${endD}px + var(--vh))` }}>
    {/* Hero: foto a colori velata + griglia di pallini e testi in sottrazione (Differenza) */}
    {hero}
    {/* Scheda progetto: sotto la foto, poi resta fissa in alto */}
    <div className="abs" style={{ left: 0, top: 932, width: 1440, height: 1895 }}>
      <div className="scheda" style={{ marginTop: 0 }}>
        {[[24, 70, t.n, x.num], [114, 140, t.title, x.client], [584, 120, t.service, (x.services.split(",")[0] || "—").trim()], [884, 90, t.yr, x.year]].map(([lx, w, k, v]) => (<div key={k as string}>
          <div className="chip" style={{ left: lx as number, top: 80, width: w as number, height: 16 }} /><div className="abs m10" style={{ left: (lx as number) + 4, top: 83 }}>{k}</div>
          <div className="abs m10" style={{ left: (lx as number) + 4, top: 105, zIndex: 1 }}>{v}</div></div>))}
        <div className="abs" style={{ left: 24, top: 102, width: 1076, height: 16, background: "var(--g2)" }} />
        <div className="abs m10 g9" style={{ left: 24, top: 132 }}>{t.details}</div>
        {[[150, t.kClient, x.client], [165, t.kSub, x.subtitle], [180, t.kSvc, x.services], [195, t.kDesc, x.desc.toUpperCase()]].map(([y, k, v]) => (<div key={k as string}>
          <div className="abs m10" style={{ left: 24, top: y as number }}>{k}</div><div className="abs m10" style={{ left: 114, top: y as number, width: 560 }}>{v}</div></div>))}
        <div className="abs m10" style={{ left: 24, top: 222 + Math.max(0, Math.ceil(x.desc.length / 95) - 2) * 13 }}>{t.kLoc}</div>
        <div className="abs m10" style={{ left: 114, top: 222 + Math.max(0, Math.ceil(x.desc.length / 95) - 2) * 13 }}>{x.location}</div>
      </div>
    </div>
    {/* Foto progetto */}
    <div className="abs" style={{ left: 0, top: FP, width: 1440, height: 1501 }}>
      <div className="rule" style={{ left: 24, top: 0, width: 1392 }} /><div className="tick" style={{ left: 720, top: 0 }} />
      <Cell n="01" lx={28} x={28} y={26} w={688} h={406} src={m[0]} v={vc(0)} />
      <Cell n="02" lx={724} x={724} y={26} w={688} h={406} src={m[1] || m[0]} v={vc(1)} />
      <div className="rule" style={{ left: 24, top: 440, width: 1392 }} /><div className="tick" style={{ left: 1068, top: 440 }} />
      <div className="abs" style={{ left: 28, top: 448, width: 1036, height: 544, background: "#333", overflow: "hidden" }}>
        {V && <div className="abs" style={{ inset: -40, backgroundImage: `url(/video/impresoft/${V.q.split("/")[0]}/p/${V.q.split("/")[1]}.jpg)`, backgroundSize: "cover", backgroundPosition: "50% 50%", filter: "blur(24px) grayscale(1)" }} />}
        {!V && p.tex && <div className="abs" style={{ left: -40, top: -40, width: 1118, height: 624, backgroundImage: `url(${p.tex})`, backgroundSize: "150%", backgroundPosition: "50% 50%", filter: "blur(24px) grayscale(1)" }} />}
        <div className="abs" style={{ inset: 0, background: "rgba(0,0,0,.42)" }} />
        <div className="abs t14" style={{ left: 60, top: 262, width: 918, textAlign: "center", color: "#fff", whiteSpace: "pre-line" }}>{x.quote}</div>
      </div>
      <div className="abs t13m up" style={{ left: 1076, top: 446 }}>{x.client}</div>
      <div className="abs t13" style={{ left: 1076, top: 464, width: 332, color: "#737373" }}>{x.sideSub}</div>
      <div className="rule" style={{ left: 24, top: 1000, width: 1392 }} />{[372, 720, 1068].map((tx) => <div key={tx} className="tick" style={{ left: tx, top: 1000 }} />)}
      <Cell n="03" lx={28} x={28} y={1026} w={340} h={466} src={m[2] || m[0]} v={vc(2)} />
      <Cell n="04" lx={376} x={376} y={1026} w={340} h={466} src={m[3] || m[0]} v={vc(3)} />
      <Cell n="05" lx={724} x={724} y={1026} w={340} h={466} src={m[4] || m[0]} v={vc(4)} />
      <div className="abs t13m" style={{ left: 1076, top: 1006 }}>{t.clientC}</div>
      <div className="abs t14 mute" style={{ left: 1076, top: 1024, width: 310 }}>{x.reality}</div>
      <div className="rule" style={{ left: 24, top: 1500, width: 1392 }} />
    </div>
    {/* Anello di foto */}
    <section className="ring" style={{ top: 2827 }}>
      <div className="abs t14 up" style={{ left: 24, top: 441 }}>{x.client}</div>
      <div className="abs t14" style={{ left: 0, top: 441, width: 1440, textAlign: "center" }}>{x.year === "—" ? "" : x.year}</div>
      <div className="abs t14" style={{ left: 1156, top: 430, width: 260, textAlign: "right" }}>{p.services.join(", ")}</div>
      {ring.length > 0 && <Ring imgs={ring} />}
    </section>
    <div className="rule" style={{ left: 24, top: 2827, width: 1392, zIndex: 2 }} />
    <div className="abs" style={{ left: 0, top: endD }}><Footer lang={lang} /></div>
  </div>
  <div className="ph-only"><Footer lang={lang} /></div></>);
}

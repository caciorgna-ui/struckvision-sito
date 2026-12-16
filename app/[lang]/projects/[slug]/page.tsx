import { notFound } from "next/navigation";
import Ring from "@/components/Ring";
import Footer from "@/components/Footer";
import { projects, projectBySlug } from "@/lib/content";
import { LANGS, T, type Lang } from "@/lib/i18n";
export function generateStaticParams() { return LANGS.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug }))); }
const COLS = [24, 198, 372, 546, 720, 894, 1068, 1242, 1410], ROWS = [32, 188, 344, 500, 656, 812];
const Cell = ({ n, x, y, w, h, src, lx }: { n: string; x: number; y: number; w: number; h: number; src?: string | null; lx: number }) => (<>
  <div className="abs t13m" style={{ left: lx, top: y - 20 }}>{n}</div>
  <div className="cell" style={{ left: x, top: y, width: w, height: h }}>{src && <div className="img" style={{ backgroundImage: `url(${src})` }} />}</div></>);
export default async function ProjectPage({ params }: { params: Promise<{ lang: Lang; slug: string }> }) {
  const { lang, slug } = await params; const p = projectBySlug(slug); if (!p) notFound();
  const x = p[lang], t = T[lang]; const m = p.main; const ring = p.ring.filter(Boolean) as string[];
  const labels: [number, number, string, string, number][] = [[198, 50, t.client, x.client, 300], [1068, 206, t.services_, x.services, 330], [24, 674, t.year, x.year, 300], [894, 674, t.location, x.location, 300]];
  const FP = 1207;
  const mrows = [[t.kClient, x.client], [t.kSub, x.subtitle], [t.kSvc, x.services], [t.kDesc, x.desc.toUpperCase()], [t.kLoc, x.location]];
  return (<>
  <div className="mob-only">
    <section className="m-hero">
      {p.hero && <div className="foto" style={{ backgroundImage: `url(${p.hero})` }} />}
      <div className="diff">
        {Array.from({ length: 30 }).map((_, i) => <span key={i} className="pt" style={{ left: `${4 + (i % 5) * 23}%`, top: `${8 + Math.floor(i / 5) * 17}%` }} />)}
        <div className="lab" style={{ left: 16, top: 88 }}><div className="e">{t.client}</div><div className="v">{x.client}</div></div>
        <div className="lab" style={{ left: 16, bottom: 24, right: 16 }}><div className="e">{t.services_}</div><div className="v" style={{ fontSize: 16, lineHeight: "18px" }}>{x.services}</div></div>
      </div>
    </section>
    <div className="m-wrap" style={{ padding: "20px 16px" }}><span className="m10" style={{ marginRight: 16 }}>N°{x.num}</span><span className="t14">{x.desc}</span></div>
    <div className="m-scheda">
      <div className="ms-row">{[[t.n, x.num], [t.title, x.client], [t.yr, x.year]].map(([k, v]) => <div key={k}><span className="m-chip m10">{k}</span><div className="m10 ms-v">{v}</div></div>)}</div>
      <div className="m10 g9" style={{ margin: "12px 0 6px" }}>{t.details}</div>
      {mrows.map(([k, v]) => <div key={k} className="ms-kv m10"><span>{k}</span><span>{v}</span></div>)}
    </div>
    <div className="m-wrap">
      {[0, 1].map((i) => <div key={i}><div className="m-rule" /><div className="t13m m-label">{String(i + 1).padStart(2, "0")}</div><div className="m-cell" style={{ aspectRatio: "692 / 406" }}>{(m[i] || m[0]) && <div className="img" style={{ backgroundImage: `url(${m[i] || m[0]})` }} />}</div></div>)}
      <div className="m-rule" style={{ marginTop: 16 }} />
      <div className="m-tex">{p.tex && <div className="tx" style={{ backgroundImage: `url(${p.tex})` }} />}<div className="vl" /><p className="t14">{x.quote}</p></div>
      <div className="t13m up" style={{ marginTop: 8 }}>{x.client}</div><div className="t13" style={{ color: "#737373" }}>{x.sideSub}</div>
      <div className="m-grid2" style={{ marginTop: 24 }}>{[2, 3, 4].map((i) => <div key={i}><div className="m-rule" /><div className="t13m m-label">{String(i + 1).padStart(2, "0")}</div><div className="m-cell" style={{ aspectRatio: "340 / 466" }}>{(m[i] || m[0]) && <div className="img" style={{ backgroundImage: `url(${m[i] || m[0]})` }} />}</div></div>)}
        <div><div className="m-rule" /><div className="t13m m-label">{t.clientC}</div><div className="t14 mute">{x.reality}</div></div></div>
    </div>
    {ring.length > 0 && <section className="m-ring"><div className="m-wrap m-ring-t"><span className="t14 up">{x.client}</span><span className="t14">{x.year === "—" ? "" : x.year}</span></div>
      <div className="m-strip"><div>{[...ring, ...ring].map((src, i) => <span key={i} style={{ backgroundImage: `url(${src})`, width: [52, 64, 76, 58, 70][i % 5] * 1.4, height: [78, 96, 110, 87, 105][i % 5] * 1.4 }} />)}</div></div>
      <div className="m-wrap t14" style={{ textAlign: "right" }}>{p.services.join(", ")}</div></section>}
    <Footer lang={lang} />
  </div>
  <div className="dsk" style={{ position: "relative", width: 1440, height: 4307 }}>
    {/* Hero: foto a colori velata + griglia di pallini e testi in sottrazione (Differenza) */}
    <section className="hero">
      {p.hero && <div className="foto" style={{ backgroundImage: `url(${p.hero})` }} />}
      <div className="diff">
        {COLS.flatMap((cx) => ROWS.map((cy) => <span key={cx + "-" + cy} className="pt" style={{ left: cx + 1.5, top: cy + 1.5 }} />))}
        {labels.map(([lx, ly, l, v, w]) => <div key={l} className="lab" style={{ left: lx, top: ly, width: w }}><div className="e">{l}</div><div className="v">{v}</div></div>)}
        <div className="abs" style={{ left: 1156, top: 368, width: 300 }}><span className="abs m10" style={{ left: 0, top: 2 }}>N°{x.num}</span><div className="abs t13" style={{ left: 44, top: 0, width: 216 }}>{x.desc}</div></div>
      </div>
    </section>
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
      <Cell n="01" lx={26} x={24} y={26} w={692} h={406} src={m[0]} />
      <Cell n="02" lx={728} x={724} y={26} w={692} h={406} src={m[1] || m[0]} />
      <div className="rule" style={{ left: 24, top: 440, width: 1392 }} /><div className="tick" style={{ left: 1068, top: 440 }} />
      <div className="abs" style={{ left: 24, top: 448, width: 1038, height: 544, background: "#333", overflow: "hidden" }}>
        {p.tex && <div className="abs" style={{ left: -40, top: -40, width: 1118, height: 624, backgroundImage: `url(${p.tex})`, backgroundSize: "150%", backgroundPosition: "50% 50%", filter: "blur(24px) grayscale(1)" }} />}
        <div className="abs" style={{ inset: 0, background: "rgba(0,0,0,.42)" }} />
        <div className="abs t14" style={{ left: 60, top: 262, width: 918, textAlign: "center", color: "#fff", whiteSpace: "pre-line" }}>{x.quote}</div>
      </div>
      <div className="abs t13m up" style={{ left: 1076, top: 446 }}>{x.client}</div>
      <div className="abs t13" style={{ left: 1076, top: 464, width: 332, color: "#737373" }}>{x.sideSub}</div>
      <div className="rule" style={{ left: 24, top: 1000, width: 1392 }} />{[372, 720, 1068].map((tx) => <div key={tx} className="tick" style={{ left: tx, top: 1000 }} />)}
      <Cell n="03" lx={26} x={28} y={1026} w={340} h={466} src={m[2] || m[0]} />
      <Cell n="04" lx={380} x={376} y={1026} w={340} h={466} src={m[3] || m[0]} />
      <Cell n="05" lx={728} x={724} y={1026} w={340} h={466} src={m[4] || m[0]} />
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
    <div className="abs" style={{ left: 0, top: 3847 }}><Footer lang={lang} /></div>
  </div></>);
}

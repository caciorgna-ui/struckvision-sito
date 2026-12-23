"use client";
import { useEffect, useRef, useState } from "react";
// Intro (sfondo nero), con la stessa timeline ed effetti del vecchio sito struckvision.com (gsap, ~5,6 s):
// 0,0–0,4  il gruppo a sinistra compare
// 0,2–0,8  "Struck Vision" sale di 20 px e appare
// 0,5–1,0  le coordinate salgono di 10 px e appaiono; intanto si "rimescolano" per 1 s (un carattere scoperto ogni 50 ms)
// 2,3–2,6  le coordinate spariscono
// 2,5–…    il claim compare una lettera ogni 30 ms; pausa 0,4 s; seconda riga uguale; pausa 0,5 s
// poi il claim sale e svanisce, poi il logo; il nero scorre via verso l'alto mentre la pagina sale dal basso (0,8 s).
// Una sola volta per scheda del browser.
const L1 = "Milano 45.4642° N, 9.1900° E", L2 = "Civitanova Marche 43.3070° N, 13.7300° E";
const G1 = "Some people like it,", G2 = "others feels Struck";
const SH = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789°.,/- "; // caratteri del rimescolamento (come il vecchio)
const p2o = (t: number) => 1 - (1 - t) * (1 - t);          // power2.out
const p2i = (t: number) => t * t;                            // power2.in
const p2io = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2); // power2.inOut
const seg = (t: number, a: number, d: number) => Math.max(0, Math.min(1, (t - a) / d));
const nsp = (s: string) => s.replace(/ /g, "").length;
// tempi (s)
const C_OUT = 2.3, G1_IN = 2.5, ST = 0.03;
const G1_END = G1_IN + (nsp(G1) - 1) * ST + 0.05, G2_IN = G1_END + 0.4, G2_END = G2_IN + (nsp(G2) - 1) * ST + 0.05;
const TAG_OUT = G2_END + 0.5, LOGO_OUT = TAG_OUT + 0.4 - 0.2, GRP_OUT = LOGO_OUT + 0.5 - 0.4, WIPE = LOGO_OUT + 0.5 - 0.4, END = WIPE + 0.8;

function chars(s: string, t: number, start: number) {
  let k = 0;
  return s.split("").map((c, i) => {
    if (c === " ") return <span key={i}> </span>;
    const o = p2o(seg(t, start + k++ * ST, 0.05));
    return <span key={i} style={{ opacity: o }}>{c}</span>;
  });
}

export default function Intro() {
  const [show, setShow] = useState(false);
  const [t, setT] = useState(0);
  const [sh, setSh] = useState<[string, string]>([L1, L2]);
  const raf = useRef(0), wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    try { if (sessionStorage.getItem("sv-intro")) return; sessionStorage.setItem("sv-intro", "1"); } catch {}
    setShow(true); document.body.style.overflow = "hidden";
    const page = document.querySelector(".pgw") as HTMLElement | null, H = document.documentElement;
    const t0 = performance.now(); let step = -1;
    const loop = (now: number) => {
      const e = (now - t0) / 1000; setT(e);
      // rimescolamento coordinate: parte con la loro entrata (0,5 s), ogni 50 ms scopre un carattere, finisce dopo 1 s
      const s = Math.floor((e - 0.5) / 0.05);
      if (s !== step && e >= 0.5) { step = s;
        const n = Math.ceil(1000 / 50);
        setSh(s > n ? [L1, L2] : ([L1, L2].map((x) => x.split("").map((c, i) => (s > i ? c : SH[Math.floor(Math.random() * SH.length)])).join("")) as [string, string]));
      }
      // uscita: il nero sale (power2.inOut) mentre la pagina arriva dal basso (power2.out)
      const z = parseFloat(getComputedStyle(H).getPropertyValue("--z")) || 1, VH = window.innerHeight / z, w = seg(e, WIPE, 0.8);
      const py = e < WIPE ? VH : VH * (1 - p2o(w)), oy = -VH * p2io(w);
      if (page) page.style.transform = py > 0.5 ? `translate3d(0, ${py}px, 0)` : "";
      if (wrap.current) wrap.current.style.transform = `translate3d(0, ${oy - (page ? py : 0)}px, 0)`; // il nero è dentro la pagina: si compensa
      if (e < END) raf.current = requestAnimationFrame(loop);
      else { if (page) page.style.transform = ""; setShow(false); document.body.style.overflow = ""; }
    };
    raf.current = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf.current); if (page) page.style.transform = ""; document.body.style.overflow = ""; };
  }, []);
  if (!show) return null;
  const grp = t < GRP_OUT ? p2o(seg(t, 0, 0.4)) : 1 - p2i(seg(t, GRP_OUT, 0.3));
  const lgIn = p2o(seg(t, 0.2, 0.6)), lgOut = p2i(seg(t, LOGO_OUT, 0.5));
  const coIn = p2o(seg(t, 0.5, 0.5)), coOut = p2i(seg(t, C_OUT, 0.3));
  const tgOut = p2i(seg(t, TAG_OUT, 0.4));
  return (<div ref={wrap} className="i-wrap" style={{ position: "fixed", left: 0, top: 0, width: 1440, height: "var(--vh)", background: "#000", zIndex: 200 }}>
    <div className="i-stage" style={{ position: "absolute", left: 0, top: "calc(var(--vh) / 2 - 450px)", width: 1440, height: 900, opacity: grp }}>
      {/* come nel vecchio sito: logo e coordinate affiancati (16 px) e centrati tra loro; claim a destra; tutto sulla linea di metà schermo */}
      <div className="i-grp" style={{ position: "absolute", left: 24, top: "50%", transform: "translateY(-50%)", display: "flex", alignItems: "center", gap: 16 }}>
        <div className="i-logo" style={{ fontWeight: 500, fontSize: 14, lineHeight: "20px", color: "#ddff00", whiteSpace: "nowrap", opacity: lgIn * (1 - lgOut), transform: `translateY(${20 * (1 - lgIn) - 10 * lgOut}px)` }}>Struck Vision</div>
        <div className="i-coords" style={{ fontFamily: "Suisse Mono, monospace", fontSize: 10, lineHeight: "12.5px", color: "#fff", opacity: coIn * (1 - coOut), transform: `translateY(${10 * (1 - coIn)}px)`, whiteSpace: "pre" }}>
          <div>{sh[0]}</div><div style={{ marginTop: 3 }}>{sh[1]}</div></div>
      </div>
      <div className="i-tag" style={{ position: "absolute", right: 24, top: "50%", fontSize: 14, lineHeight: "20px", color: "#ddff00", whiteSpace: "pre", textAlign: "right", opacity: 1 - tgOut, transform: `translateY(calc(-50% - ${10 * tgOut}px))` }}>
        <span className="g1">{chars(G1, t, G1_IN)}</span> <span className="g2">{chars(G2, t, G2_IN)}</span>
      </div>
    </div>
  </div>);
}

"use client";
import { useEffect, useRef, useState } from "react";
// Intro: composizione che si crea lentamente. Il logo appare, le coordinate vengono "battute a macchina"
// lettera per lettera (con 3 caratteri in decodifica davanti al cursore), poi il claim viene scritto allo stesso modo.
const L1 = "Milano 45.4642° N, 9.1900° E", L2 = "Civitanova Marche 43.3070° N, 13.7300° E";
const G1 = "Some people like it,", G2 = "others feels Struck";
const CH = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789./°,-";
const MS = 48;           // ms per lettera (coordinate)
const MS_TAG = 62;       // ms per lettera (claim)
const T_LOGO = 250, T_L1 = 700, T_L2 = T_L1 + L1.length * MS + 180;
const T_CO_OUT = T_L2 + L2.length * MS + 900;
const T_G1 = T_CO_OUT + 500, T_G2 = T_G1 + G1.length * MS_TAG + 250;
const T_END = T_G2 + G2.length * MS_TAG + 1100, T_OUT = T_END + 500, T_HIDE = T_OUT + 900;
const rnd = () => CH[Math.floor(Math.random() * CH.length)];
// testo battuto fino al tempo t: parte fissa + 3 caratteri che si decodificano
function typed(s: string, t: number, start: number, ms: number, tail = 3) {
  const p = (t - start) / ms; if (p <= 0) return { txt: "", done: false, on: false };
  const n = Math.min(s.length, Math.floor(p)); let txt = s.slice(0, n);
  for (let i = n; i < Math.min(s.length, n + tail); i++) txt += s[i] === " " ? " " : rnd();
  return { txt, done: n >= s.length, on: true };
}
export default function Intro() {
  const [show, setShow] = useState(false);
  const [t, setT] = useState(0);
  const raf = useRef(0);
  useEffect(() => {
    try { if (sessionStorage.getItem("sv-intro")) return; sessionStorage.setItem("sv-intro", "1"); } catch {}
    setShow(true); document.body.style.overflow = "hidden";
    const t0 = performance.now(); let last = -1;
    const loop = (now: number) => { const e = now - t0;
      if (e - last > 32 || e >= T_HIDE) { last = e; setT(e); } // ~30 fps: le lettere in decodifica cambiano in modo continuo
      if (e < T_HIDE) raf.current = requestAnimationFrame(loop); else { setShow(false); document.body.style.overflow = ""; } };
    raf.current = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf.current); document.body.style.overflow = ""; };
  }, []);
  if (!show) return null;
  const ease = "cubic-bezier(.16,1,.3,1)";
  const tr = `opacity 1s ${ease}, transform 1.2s ${ease}`;
  const a = typed(L1, t, T_L1, MS), b = typed(L2, t, T_L2, MS), g1 = typed(G1, t, T_G1, MS_TAG, 2), g2 = typed(G2, t, T_G2, MS_TAG, 2);
  const cur1 = t >= T_L1 && t < T_L2, cur2 = t >= T_L2 && t < T_CO_OUT;
  const curG = t >= T_G1 && t < T_END;
  const logoOn = t >= T_LOGO && t < T_END, coOn = t >= T_L1 && t < T_CO_OUT, end = t >= T_END;
  return (<div className="i-wrap" style={{ position: "fixed", left: 0, top: 0, width: 1440, height: "var(--vh)", background: "#000", zIndex: 200, transform: t >= T_OUT ? "translateY(-100%)" : "none", transition: `transform .9s ${ease}` }}>
    <div className="i-stage" style={{ position: "absolute", left: 0, top: "calc(var(--vh) / 2 - 450px)", width: 1440, height: 900 }}>
      <div className="abs i-logo" style={{ left: 24, top: 460, fontWeight: 500, fontSize: 14, lineHeight: "20px", color: "#ddff00", opacity: logoOn ? 1 : 0, transform: `translateY(${t < T_LOGO ? 0 : end ? -30 : -20}px)`, transition: tr }}>Struck Vision</div>
      <div className="abs i-coords" style={{ left: 121, top: 438, fontFamily: "Suisse Mono, monospace", fontSize: 10, lineHeight: "12.5px", color: "#fff", opacity: coOn ? 1 : 0, transform: `translateY(${coOn ? 0 : -10}px)`, transition: tr, whiteSpace: "pre" }}>
        <div>{a.txt}{cur1 && <span className="tw-cur" />}</div><div style={{ marginTop: 3 }}>{b.txt}{cur2 && <span className="tw-cur" />}</div></div>
      <div className="abs i-tag" style={{ left: 1150, top: 440, color: "#ddff00", whiteSpace: "pre", opacity: end ? 0 : 1, transform: `translateY(${end ? -10 : 0}px)`, transition: tr }}>
        <span className="g1">{g1.txt}{g1.done ? " " : ""}{curG && !g1.done && <span className="tw-cur" />}</span><span className="g2">{g2.txt}{curG && g1.done && <span className="tw-cur" />}</span>
      </div>
    </div>
  </div>);
}

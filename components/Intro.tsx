"use client";
import { useEffect, useState } from "react";
// Replica del componente Figma "Intro" (Step 0 → 8, poi push verso la home dopo 4.8 s)
const L1 = "Milano 45.4642° N, 9.1900° E", L2 = "Civitanova Marche 43.3070° N, 13.7300° E";
const CH = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789./°,-";
const scr = (s: string, keep: number) => s.split("").map((c, i) => (i < keep || c === " " ? c : CH[Math.floor(Math.random() * CH.length)])).join("");
export default function Intro() {
  const [show, setShow] = useState(false);
  const [step, setStep] = useState(0);
  const [lines, setLines] = useState([scr(L1, 0), scr(L2, 0)]);
  const [out, setOut] = useState(false);
  useEffect(() => {
    try { if (sessionStorage.getItem("sv-intro")) return; sessionStorage.setItem("sv-intro", "1"); } catch {}
    setShow(true); document.body.style.overflow = "hidden";
    const T: ReturnType<typeof setTimeout>[] = []; const at = (ms: number, f: () => void) => T.push(setTimeout(f, ms));
    at(10, () => setStep(1));
    const keep = [7, 14, 21, 40];
    keep.forEach((k, i) => at(610 + i * 250, () => setLines([scr(L1, k), scr(L2, k + 11)])));
    at(1700, () => setStep(5)); at(2010, () => setStep(6)); at(3010, () => setStep(7)); at(4010, () => setStep(8));
    at(4800, () => setOut(true)); at(5600, () => { setShow(false); document.body.style.overflow = ""; });
    return () => { T.forEach(clearTimeout); document.body.style.overflow = ""; };
  }, []);
  if (!show) return null;
  const tr = "opacity .6s cubic-bezier(.25,.46,.45,.94), transform .6s cubic-bezier(.25,.46,.45,.94)";
  return (<div className="i-wrap" style={{ position: "fixed", left: 0, top: 0, width: 1440, height: "var(--vh)", background: "#000", zIndex: 200, transform: out ? "translateY(-100%)" : "none", transition: "transform .8s cubic-bezier(.25,.46,.45,.94)" }}>
    <div className="i-stage" style={{ position: "absolute", left: 0, top: "calc(var(--vh) / 2 - 450px)", width: 1440, height: 900 }}>
      <div className="abs i-logo" style={{ left: 24, top: 460, fontWeight: 500, fontSize: 14, lineHeight: "20px", color: "#ddff00", opacity: step >= 1 && step < 8 ? 1 : 0, transform: `translateY(${step === 0 ? 0 : step >= 8 ? -30 : -20}px)`, transition: tr }}>Struck Vision</div>
      <div className="abs i-coords" style={{ left: 121, top: 448, fontFamily: "Suisse Mono, monospace", fontSize: 9, lineHeight: "11px", color: "#fff", opacity: step >= 1 && step < 5 ? 1 : 0, transform: `translateY(${step >= 1 ? -10 : 0}px)`, transition: tr, whiteSpace: "pre" }}>
        <div>{lines[0]}</div><div style={{ marginTop: 3 }}>{lines[1]}</div></div>
      <div className="abs i-tag" style={{ left: 1186, top: 440, display: "flex", gap: 4, color: "#ddff00", transform: `translateY(${step >= 8 ? -10 : 0}px)`, transition: tr }}>
        <span style={{ opacity: step >= 6 && step < 8 ? 1 : 0, transition: tr }}>Some people like it,</span>
        <span style={{ opacity: step >= 7 && step < 8 ? 1 : 0, transition: tr }}>others feels Struck</span>
      </div>
    </div>
  </div>);
}

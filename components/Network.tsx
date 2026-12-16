"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSite } from "./SiteData";
import { SVC_ORDER, SVC_W, IDLE_A, IDLE_B, STEP1, HUB, FOCUS_RING, FOCUS_CENTER, FOCUS_PROJ } from "@/lib/net";
import { T, type Lang } from "@/lib/i18n";

type Phase = "step0" | "step1" | "step2" | "idleA" | "idleB";
type P2 = [number, number];
// posizioni dei progetti: quelle di Figma per i progetti esistenti, per i nuovi (aggiunti dal pannello) un posto libero sull'anello esterno
function placeAll(names: string[]) {
  const A: Record<string, P2> = {}, B: Record<string, P2> = {}; const ang: number[] = [];
  const toAng = ([x, y]: P2) => Math.atan2((y + 12 - 550) / 430, (x + 12 - 720) / 590);
  names.forEach((n) => { if (IDLE_A[n]) { A[n] = IDLE_A[n]; B[n] = IDLE_B[n] || IDLE_A[n]; ang.push(toAng(IDLE_A[n])); } });
  names.forEach((n, k) => { if (A[n]) return;
    const s = [...ang].sort((a, b) => a - b); let best = 0, gap = -1;
    if (!s.length) best = -Math.PI / 2; else s.forEach((a, i) => { const b = i + 1 < s.length ? s[i + 1] : s[0] + Math.PI * 2; if (b - a > gap) { gap = b - a; best = (a + b) / 2; } });
    const p: P2 = [720 + 590 * Math.cos(best) - 12, 550 + 430 * Math.sin(best) - 12]; A[n] = p; B[n] = [p[0] + (k % 2 ? 14 : -14), p[1] + 12]; ang.push(best); });
  return { A, B };
}
const VW = 840, VH = 1950, VKX = 0.72, VKY = 1.5; // verticale: +30% in altezza rispetto alla prima versione
const EASE_STEP = "cubic-bezier(.25,.46,.45,.94)", EASE_NET = "cubic-bezier(.16,1,.3,1)", EASE_IDLE = "ease-in-out";

export default function Network({ lang }: { lang: Lang }) {
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("step0");
  const [hov, setHov] = useState<{ t: "s" | "p"; k: string } | null>(null);
  const [focus, setFocus] = useState<string | null>(null);
  const [dur, setDur] = useState<[number, string]>([0, EASE_STEP]);
  // schermo verticale (telefono/tablet): stesso schema, sviluppato in altezza
  const [vert, setVert] = useState(false);
  useEffect(() => { const f = () => setVert(Math.min(screen.width, screen.height) < 1024 && window.innerHeight > window.innerWidth); f(); window.addEventListener("resize", f); return () => window.removeEventListener("resize", f); }, []);
  const { projects, services } = useSite();
  const PRJ_ORDER = useMemo(() => projects.map((p) => p.name), [projects]);
  const { A: POS_A, B: POS_B } = useMemo(() => placeAll(PRJ_ORDER), [PRJ_ORDER]);
  const pdata = useMemo(() => Object.fromEntries(projects.map((p) => [p.name, p])), [projects]);
  const links = useMemo(() => PRJ_ORDER.flatMap((pn) => (pdata[pn]?.services || []).filter((s) => SVC_ORDER.includes(s)).map((s) => ({ p: pn, s }))), [pdata, PRJ_ORDER]);
  const linked = (pn: string, s: string) => links.some((l) => l.p === pn && l.s === s);

  // sequenza di entrata (Step 0 → 1 → 2 → Idle) e loop Idle A ↔ Idle B
  useEffect(() => {
    const el = ref.current!; let timers: ReturnType<typeof setTimeout>[] = []; let started = false;
    const at = (ms: number, f: () => void) => timers.push(setTimeout(f, ms));
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || started) return; started = true;
      at(600, () => { setDur([900, EASE_STEP]); setPhase("step1"); });
      at(600 + 900 + 300, () => { setDur([1000, EASE_STEP]); setPhase("step2"); });
      at(600 + 900 + 300 + 1000 + 300, () => { setDur([900, EASE_STEP]); setPhase("idleA"); });
    }, { threshold: 0.25 });
    io.observe(el); return () => { io.disconnect(); timers.forEach(clearTimeout); };
  }, []);
  useEffect(() => {
    if (hov || focus || (phase !== "idleA" && phase !== "idleB")) return;
    const t = setTimeout(() => { setDur([2400, EASE_IDLE]); setPhase(phase === "idleA" ? "idleB" : "idleA"); }, phase === "idleA" && dur[0] !== 2400 ? 900 : 2400);
    return () => clearTimeout(t);
  }, [phase, hov, focus, dur]);

  // trasformazione orizzontale → verticale: stretto in larghezza, allungato in altezza, centrato
  const CW = vert ? VW : 1440, CH = vert ? VH : 1100;
  // schema ruotato di 90°: ciò che su desktop è orizzontale qui si sviluppa in altezza
  const R0 = (cx: number, cy: number): [number, number] => [CW / 2 + (cy - 550) * VKX, CH / 2 + (cx - 720) * VKY];
  // logo (hub) esattamente al centro dello schema verticale
  const [ox, oy] = useMemo(() => { if (!vert) return [0, 0]; const h = HUB.idleA; const [X, Y] = R0(h[0] + h[2] / 2, h[1] + h[3] / 2); return [CW / 2 - X, CH / 2 - Y]; }, [vert, CW, CH]); // eslint-disable-line react-hooks/exhaustive-deps
  const R = (cx: number, cy: number): [number, number] => { const [X, Y] = R0(cx, cy); return [X + ox, Y + oy]; };
  const clampX = (l: number, w: number) => Math.max(12, Math.min(CW - w - 12, l));
  const S = (x: number, y: number, w: number, h: number): [number, number] => { if (!vert) return [x, y]; const [X, Y] = R(x + w / 2, y + h / 2); return [clampX(X - w / 2, w), Y - h / 2]; };
  const Pp = (name: string, x: number, y: number): [number, number] => { if (!vert) return [x, y]; const [X, Y] = R(x + 12, y + 12); return [clampX(X - 12, 66 + name.length * 7.4), Y - 12]; };
  const interact = hov || focus;
  const base = phase === "idleB" && !interact ? { ...IDLE_B, ...POS_B } : { ...IDLE_A, ...POS_A };
  const hubBox0 = focus ? HUB.step2 : interact ? HUB.step2 : phase === "step0" ? HUB.step0 : phase === "step1" ? HUB.step1 : phase === "step2" ? HUB.step2 : phase === "idleB" ? HUB.idleB : HUB.idleA;

  // stato di ogni servizio
  const svc = SVC_ORDER.map((name, i) => {
    let x: number, y: number, w = SVC_W[name], h = 30, op = 1, on = false, dot = false;
    if (focus) {
      if (name === focus) { [x, y] = FOCUS_CENTER[name]; h = 34; on = true; } else { [x, y] = FOCUS_RING[name]; op = 0.45; }
    } else if (phase === "step0") { x = 719; y = 559; w = 2; h = 2; op = 0; dot = true; }
    else if (phase === "step1") { [x, y] = STEP1[name]; w = 18; h = 18; dot = true; }
    else {
      [x, y] = base[name];
      if (hov?.t === "s") { on = hov.k === name; op = on ? 1 : 0.35; }
      if (hov?.t === "p") { on = linked(hov.k, name); op = on ? 1 : 0.35; }
    }
    const slug = services.find((s) => s.title === name)?.slug;
    [x, y] = S(x, y, w, h);
    return { name, i, x, y, w, h, op, on, dot, slug };
  });
  // stato di ogni progetto
  const prj = PRJ_ORDER.map((name, i) => {
    let x: number, y: number, op = 1, mode: "idle" | "hover" | "focus" = "idle";
    if (focus) { const f = FOCUS_PROJ[focus][name] || [...POS_A[name], linked(name, focus) ? 1 : 0]; x = f[0]; y = f[1]; op = f[2]; mode = op ? "focus" : "idle"; }
    else if (phase === "step0" || phase === "step1") { x = 708; y = 548; op = 0; }
    else {
      [x, y] = base[name];
      if (hov?.t === "s") op = linked(name, hov.k) ? 1 : 0.15;
      if (hov?.t === "p") { if (hov.k === name) mode = "hover"; else op = 0.15; }
    }
    [x, y] = Pp(name, x, y);
    const p = pdata[name];
    return { name, i, x, y, op, mode, p };
  });
  const hubC = R(hubBox0[0] + hubBox0[2] / 2, hubBox0[1] + hubBox0[3] / 2);
  const hubBox = vert ? [hubC[0] - hubBox0[2] / 2, hubC[1] - hubBox0[3] / 2, hubBox0[2], hubBox0[3]] : hubBox0;
  const center = (n: string) => { const s = svc.find((q) => q.name === n); if (s) return [s.x + s.w / 2, s.y + s.h / 2]; const p = prj.find((q) => q.name === n)!; return [p.x + 12, p.y + 12]; };
  const linkState = (l: { p: string; s: string }) => {
    if (phase === "step0" || phase === "step1") return [0, false];
    if (focus) return l.s === focus ? [1, true] : [0, false];
    if (hov?.t === "s") return hov.k === l.s ? [1, true] : [0.04, false];
    if (hov?.t === "p") return hov.k === l.p ? [1, true] : [0.04, false];
    return [0.1, false];
  };
  const vars = { ["--d" as string]: `${dur[0]}ms`, ["--e" as string]: dur[1] } as React.CSSProperties;
  const enterHover = (t: "s" | "p", k: string) => { if (focus || phase.startsWith("step")) return; setDur([450, EASE_NET]); setHov({ t, k }); };
  const leave = () => { if (focus) return; setDur([450, EASE_NET]); setHov(null); };

  const bgReset = (e: React.MouseEvent) => { const t = e.target as Element; if (focus && (t === e.currentTarget || t.tagName === "svg" || t.tagName === "circle" || t.tagName === "line")) { setDur([1000, EASE_NET]); setFocus(null); setHov(null); } };
  return (<section className="net" ref={ref} style={{ ...vars, ...(vert ? { width: CW, height: CH, zoom: (document.documentElement.classList.contains("ph") ? 720 : 1440) / CW } : {}) }} onClick={bgReset}>
    <svg width={CW} height={CH}>
      {vert ? Array.from({ length: 5 * 10 }).map((_, i) => <circle key={i} cx={24 + (i % 5) * ((CW - 48) / 4)} cy={40 + Math.floor(i / 5) * ((CH - 80) / 9)} r={2} fill="#bfbfbf" />)
        : Array.from({ length: 63 }).map((_, i) => <circle key={i} cx={24 + (i % 9) * 174} cy={40 + Math.floor(i / 9) * 170} r={2} fill="#bfbfbf" />)}
      {links.map((l, i) => { const [a, b] = [center(l.p), center(l.s)]; const [o, y] = linkState(l) as [number, boolean];
        return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={y ? "#ddff00" : "#000"} strokeWidth={1} strokeOpacity={o} />; })}
    </svg>
    <div className="hub" style={{ left: hubBox[0], top: hubBox[1], width: hubBox[2], height: hubBox[3], opacity: focus ? 0 : 1 }}><img src="/smart-logo.svg" alt="" /></div>
    {focus && <button className="reset" onClick={() => { setDur([1000, EASE_NET]); setFocus(null); setHov(null); }}>{T[lang].reset}</button>}
    {svc.map((s) => (
      <button key={s.name} className={`nd svc m11 ${s.on ? "on" : ""} ${s.dot ? "dot" : ""}`} style={{ left: s.x, top: s.y, width: s.w, height: s.h, opacity: s.op }}
        onMouseEnter={() => enterHover("s", s.name)} onMouseLeave={leave}
        onClick={() => { if (focus === s.name && s.slug) { router.push(`/${lang}/services/${s.slug}`); return; } setDur([1000, EASE_NET]); setHov(null); setFocus(s.name); }}>
        <span style={{ opacity: s.dot ? 0 : 1, lineHeight: s.h === 34 ? "20px" : "16px" }}>{String(s.i + 1).padStart(2, "0")}&nbsp;&nbsp;{s.name}</span>
      </button>))}
    {prj.map((q) => { const m = q.mode; const img = q.p?.net;
      const L = m === "hover" ? { ph: [-43, -43, 110, 8], nc: [73, -8], tt: 103, ty: -6, tg: 11 } : m === "focus" ? { ph: [-24, -24, 72, 5], nc: [54, 2], tt: 84, ty: 4, tg: 21 } : { ph: [0, 0, 24, 2.5], nc: [30, 2], tt: 60, ty: 4, tg: 21 };
      const tag = m === "hover" ? `${String(q.p?.services.length || 0).padStart(2, "0")} / 08` : (q.p?.services.join(" · ") || (lang === "it" ? "Servizi da definire" : "Services to be defined"));
      return (<Link key={q.name} href={`/${lang}/projects/${q.p?.slug}`} className="nd prj" style={{ left: q.x, top: q.y, opacity: q.op, zIndex: m === "hover" ? 6 : 4 }}
        onMouseEnter={() => enterHover("p", q.name)} onMouseLeave={leave}>
        <span className="ph" style={{ left: L.ph[0], top: L.ph[1], width: L.ph[2], height: L.ph[2], filter: `blur(${L.ph[3]}px)`, backgroundImage: img ? `url(${img})` : undefined }} />
        <span className="nc" style={{ left: L.nc[0], top: L.nc[1] }} />
        <span className="nm m11" style={{ left: L.nc[0] + 4, top: L.nc[1] + 2 }}>{q.p?.num}</span>
        <span className="tt m11" style={{ left: L.tt, top: L.ty }}>{q.name}</span>
        <span className="tg m11" style={{ left: L.tt, top: L.ty + 17, opacity: m === "idle" ? 0 : 1 }}>{tag}</span>
      </Link>); })}
  </section>);
}

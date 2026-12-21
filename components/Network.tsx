"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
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
const VW = 840, VH = 1560, VKX = 0.56, VKY = 1.15; // verticale: più compatto, sta in una schermata
type Box = { x: number; y: number; w: number; h: number; o: number };
// curva cubic-bezier calcolata in JS: le posizioni si muovono a 60fps con transform, linee comprese
function bez(css: string) {
  const m = css.match(/cubic-bezier\(([^)]+)\)/); const [x1, y1, x2, y2] = m ? m[1].split(",").map(Number) : [0.42, 0, 0.58, 1];
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const X = (t: number) => ((ax * t + bx) * t + cx) * t, Y = (t: number) => ((ay * t + by) * t + cy) * t, dX = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => { if (x <= 0) return 0; if (x >= 1) return 1; let t = x; for (let i = 0; i < 8; i++) { const d = dX(t); const e = X(t) - x; if (Math.abs(e) < 1e-5 || !d) break; t -= e / d; } return Y(Math.max(0, Math.min(1, t))); };
}
const EASE_STEP = "cubic-bezier(.25,.46,.45,.94)", EASE_NET = "cubic-bezier(.16,1,.3,1)", EASE_IDLE = "ease-in-out";

// kx: allarga in orizzontale le distanze tra i nodi (schema "ovale"), senza deformare i nodi; solo su schermo orizzontale
// ek: ingrandisce ogni elemento attorno al proprio centro (le linee e la disposizione non cambiano)
export default function Network({ lang, kx: kx0 = 1, ek: ek0 = 1 }: { lang: Lang; kx?: number; ek?: number }) {
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("step0");
  const [hov, setHov] = useState<{ t: "s" | "p"; k: string } | null>(null);
  const [focus, setFocus] = useState<string | null>(null);
  const [dur, setDur] = useState<[number, string]>([0, EASE_STEP]);
  const els = useRef<Record<string, HTMLElement | null>>({}), lineEls = useRef<(SVGLineElement | null)[]>([]);
  const anim = useRef<Record<string, { from: Box; to: Box; cur: Box; t0: number; d: number; e: (t: number) => number }>>({});
  const raf = useRef(0), moved = useRef(false), dragPos = useRef<Record<string, [number, number]>>({});
  // schermo verticale (telefono/tablet): stesso schema, sviluppato in altezza
  const [vert, setVert] = useState(false);
  useEffect(() => { const f = () => setVert(Math.min(screen.width, screen.height) < 1024 && window.innerHeight > window.innerWidth); f(); window.addEventListener("resize", f); return () => window.removeEventListener("resize", f); }, []);
  const { projects, services } = useSite();
  const PRJ_ORDER = useMemo(() => projects.map((p) => p.name), [projects]);
  const { A: POS_A, B: POS_B } = useMemo(() => placeAll(PRJ_ORDER), [PRJ_ORDER]);
  const pdata = useMemo(() => Object.fromEntries(projects.map((p) => [p.name, p])), [projects]);
  const links = useMemo(() => PRJ_ORDER.flatMap((pn) => (pdata[pn]?.services || []).filter((s) => SVC_ORDER.includes(s)).map((s) => ({ p: pn, s }))), [pdata, PRJ_ORDER]);
  const linked = (pn: string, s: string) => links.some((l) => l.p === pn && l.s === s);

  // sequenza di apertura (Step 0 → 1 → 2 → Idle, veloce) e chiusura (→ Step 0).
  // In home la scena manda "sv-net" (true = apri, false = chiudi) ogni volta che il grafico entra o esce scrollando;
  // senza la scena si apre una volta quando diventa visibile.
  useEffect(() => {
    const el = ref.current!; let timers: ReturnType<typeof setTimeout>[] = []; let started = false, driven = false;
    const at = (ms: number, f: () => void) => timers.push(setTimeout(f, ms));
    const clear = () => { timers.forEach(clearTimeout); timers = []; };
    const open = () => {
      clear();
      at(120, () => { setDur([500, EASE_STEP]); setPhase("step1"); });
      at(120 + 500 + 100, () => { setDur([550, EASE_STEP]); setPhase("step2"); });
      at(120 + 500 + 100 + 550 + 100, () => { setDur([500, EASE_STEP]); setPhase("idleA"); });
    };
    const close = () => { clear(); setFocus(null); setHov(null); setDur([450, EASE_STEP]); setPhase("step0"); };
    const ev = (e: Event) => { driven = true; if ((e as CustomEvent<boolean>).detail) open(); else close(); };
    window.addEventListener("sv-net", ev);
    const io = new IntersectionObserver(([e]) => {
      if (driven || !e.isIntersecting || started) return; started = true; open();
    }, { threshold: 0.25 });
    io.observe(el); return () => { io.disconnect(); clear(); window.removeEventListener("sv-net", ev); };
  }, []);
  useEffect(() => {
    if (hov || focus || (phase !== "idleA" && phase !== "idleB")) return;
    const t = setTimeout(() => { setDur([2400, EASE_IDLE]); setPhase(phase === "idleA" ? "idleB" : "idleA"); }, phase === "idleA" && dur[0] !== 2400 ? 900 : 2400);
    return () => clearTimeout(t);
  }, [phase, hov, focus, dur]);

  // trasformazione orizzontale → verticale: stretto in larghezza, allungato in altezza, centrato
  const CW = vert ? VW : 1440, CH0 = vert ? VH : 1100; let CH = CH0, DY = 0, DX = 0;
  // schema ruotato di 90°: ciò che su desktop è orizzontale qui si sviluppa in altezza
  const R0 = (cx: number, cy: number): [number, number] => [CW / 2 + (cy - 550) * VKX, CH0 / 2 + (cx - 720) * VKY];
  // logo (hub) esattamente al centro dello schema verticale
  const [ox, oy] = useMemo(() => { if (!vert) return [0, 0]; const h = HUB.idleA; const [X, Y] = R0(h[0] + h[2] / 2, h[1] + h[3] / 2); return [CW / 2 - X, CH0 / 2 - Y]; }, [vert, CW, CH0]); // eslint-disable-line react-hooks/exhaustive-deps
  const R = (cx: number, cy: number): [number, number] => { const [X, Y] = R0(cx, cy); return [X + ox + DX, Y + oy + DY]; };
  const clampX = (l: number, w: number) => Math.max(12, Math.min(CW - w - 12, l));
  const S = (x: number, y: number, w: number, h: number): [number, number] => { if (!vert) return [x, y]; const [X, Y] = R(x + w / 2, y + h / 2); return [clampX(X - w / 2, w), Y - h / 2]; };
  // telefono: i progetti nella metà sinistra hanno l'etichetta specchiata (a sinistra della foto), così l'ingombro è uguale sui due lati
  const LW = (n: string) => 36 + n.length * 6.6;
  const mir = useMemo(() => { const m: Record<string, boolean> = {}; if (vert) PRJ_ORDER.forEach((n) => { const a = POS_A[n]; if (a) m[n] = R0(a[0] + 12, a[1] + 12)[0] + ox < CW / 2; }); return m; }, [vert, PRJ_ORDER, POS_A, ox]); // eslint-disable-line react-hooks/exhaustive-deps
  const Pp = (name: string, x: number, y: number): [number, number] => { if (!vert) return [x, y]; const [X, Y] = R(x + 12, y + 12); const l = X - 12, w = LW(name);
    return [mir[name] ? Math.max(12 + w, Math.min(CW - 36, l)) : Math.max(12, Math.min(CW - 36 - w, l)), Y - 12]; };
  // telefono: altezza ritagliata sui nodi, con sopra e sotto lo stesso margine che c'è ai lati
  if (vert) {
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    const box = () => { x0 = 1e9; x1 = -1e9; y0 = 1e9; y1 = -1e9; states.forEach((st) => {
      SVC_ORDER.forEach((n) => { if (!st[n]) return; const [l, t] = S(st[n][0], st[n][1], SVC_W[n], 30); add(l, t, SVC_W[n], 30); });
      PRJ_ORDER.forEach((n) => { if (!st[n]) return; const [l, t] = Pp(n, st[n][0], st[n][1]); if (mir[n]) add(l - LW(n), t, 24 + LW(n), 24); else add(l, t, 24 + LW(n), 24); }); }); };
    const add = (l: number, t: number, w: number, h: number) => { x0 = Math.min(x0, l); x1 = Math.max(x1, l + w); y0 = Math.min(y0, t); y1 = Math.max(y1, t + h); };
    const states: Record<string, P2>[] = [{ ...IDLE_A, ...POS_A }, { ...IDLE_B, ...POS_B }]; // schema a riposo
    box(); // il logo resta al centro: niente spostamento orizzontale
    const m = Math.max(24, Math.min(x0, CW - x1)); DY = m - y0; CH = Math.round(y1 - y0 + 2 * m);
  }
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
  const hubBox = vert ? [hubC[0] - hubBox0[2] * 0.6, hubC[1] - hubBox0[3] * 0.6, hubBox0[2] * 1.2, hubBox0[3] * 1.2] : hubBox0; // logo +20% su telefono
  const center = (n: string) => { const s = svc.find((q) => q.name === n); if (s) return [s.x + s.w / 2, s.y + s.h / 2]; const p = prj.find((q) => q.name === n)!; return [p.x + 12, p.y + 12]; };
  const linkState = (l: { p: string; s: string }) => {
    if (phase === "step0" || phase === "step1") return [0, false];
    if (focus) return l.s === focus ? [1, true] : [0, false];
    if (hov?.t === "s") return hov.k === l.s ? [1, true] : [0.04, false];
    if (hov?.t === "p") return hov.k === l.p ? [1, true] : [0.04, false];
    return [0.1, false];
  };
  // destinazioni di ogni elemento; il motore le raggiunge con la curva della fase corrente
  const targets: Record<string, Box> = { hub: { x: hubBox[0], y: hubBox[1], w: hubBox[2], h: hubBox[3], o: focus ? 0 : 1 } };
  const kx = vert ? 1 : kx0, sx = (cx: number, w: number) => 720 + (cx + w / 2 - 720) * kx - w / 2; // stretch attorno al centro
  svc.forEach((q) => { targets["s:" + q.name] = { x: sx(q.x, q.w), y: q.y, w: q.w, h: q.h, o: q.op }; });
  prj.forEach((q) => { targets["p:" + q.name] = { x: sx(q.x, 24), y: q.y, w: 24, h: 24, o: q.op }; });
  const ekS = !vert && ek0 !== 1 ? ` scale(${ek0})` : "";
  const apply = () => {
    const now = performance.now(); let busy = false; const A = anim.current;
    for (const k in A) { const a = A[k]; const t = a.d ? Math.min(1, (now - a.t0) / a.d) : 1; if (t < 1) busy = true; const f = a.e(t);
      const c = a.cur; c.x = a.from.x + (a.to.x - a.from.x) * f; c.y = a.from.y + (a.to.y - a.from.y) * f; c.w = a.from.w + (a.to.w - a.from.w) * f; c.h = a.from.h + (a.to.h - a.from.h) * f; c.o = a.from.o + (a.to.o - a.from.o) * f;
      const el = els.current[k]; if (!el) continue; el.style.transform = `translate3d(${c.x}px,${c.y}px,0)${ekS}`; el.style.opacity = String(c.o);
      if (k[0] !== "p") { el.style.width = c.w + "px"; el.style.height = c.h + "px"; } }
    links.forEach((l, i) => { const ln = lineEls.current[i], p = A["p:" + l.p]?.cur, q = A["s:" + l.s]?.cur; if (!ln || !p || !q) return;
      ln.setAttribute("x1", String(p.x + 12)); ln.setAttribute("y1", String(p.y + 12)); ln.setAttribute("x2", String(q.x + q.w / 2)); ln.setAttribute("y2", String(q.y + q.h / 2)); });
    raf.current = busy ? requestAnimationFrame(apply) : 0;
  };
  const kick = () => { if (!raf.current) raf.current = requestAnimationFrame(apply); };
  useLayoutEffect(() => {
    const now = performance.now(), e = bez(dur[1]); const A = anim.current;
    for (const k in targets) { let T = targets[k]; const dp = dragPos.current[k]; if (dp && !focus) T = { ...T, x: dp[0], y: dp[1] };
      const a = A[k]; if (!a) { A[k] = { from: { ...T }, to: { ...T }, cur: { ...T }, t0: now, d: 0, e }; continue; }
      if (a.to.x !== T.x || a.to.y !== T.y || a.to.w !== T.w || a.to.h !== T.h || a.to.o !== T.o) { a.from = { ...a.cur }; a.to = { ...T }; a.t0 = now; a.d = dur[0]; a.e = e; } }
    if (raf.current) cancelAnimationFrame(raf.current); raf.current = 0; apply();
  });
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  // telefono: si trascina un nodo col dito per spostarlo; un tocco senza trascinare apre la pagina
  const grab = (k: string) => (ev: React.PointerEvent) => {
    if (!vert) return; const sec = ref.current!, sc = sec.getBoundingClientRect().width / CW; const a = anim.current[k]; if (!a) return;
    const sx = ev.clientX, sy = ev.clientY, ox0 = a.cur.x, oy0 = a.cur.y; moved.current = false;
    const mv = (e: PointerEvent) => { const dx = (e.clientX - sx) / sc, dy = (e.clientY - sy) / sc; if (!moved.current && Math.hypot(dx, dy) < 8) return; moved.current = true;
      const nx = Math.max(0, Math.min(CW - a.cur.w, ox0 + dx)), ny = Math.max(0, Math.min(CH - a.cur.h, oy0 + dy)); dragPos.current[k] = [nx, ny];
      a.from = { ...a.cur, x: nx, y: ny }; a.to = { ...a.to, x: nx, y: ny }; a.cur.x = nx; a.cur.y = ny; a.d = 0; kick(); };
    const up = () => { window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); setTimeout(() => { moved.current = false; }, 50); };
    window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
  };
  const drg = vert ? { touchAction: "none" as const } : {};
  const vars = { ["--d" as string]: `${dur[0]}ms`, ["--e" as string]: dur[1] } as React.CSSProperties;
  const enterHover = (t: "s" | "p", k: string) => { if (focus || phase.startsWith("step")) return; setDur([450, EASE_NET]); setHov({ t, k }); };
  const leave = () => { if (focus) return; setDur([450, EASE_NET]); setHov(null); };

  const bgReset = (e: React.MouseEvent) => { const t = e.target as Element; if (focus && (t === e.currentTarget || t.tagName === "svg" || t.tagName === "circle" || t.tagName === "line")) { setDur([1000, EASE_NET]); setFocus(null); setHov(null); } };
  return (<section className="net" ref={ref} style={{ ...vars, ...(vert ? { width: CW, height: CH, zoom: (document.documentElement.classList.contains("ph") ? 720 : 1440) / CW } : {}) }} onClick={bgReset}>
    <svg width={CW} height={CH}>
      {vert ? Array.from({ length: 5 * 10 }).map((_, i) => <circle key={i} cx={24 + (i % 5) * ((CW - 48) / 4)} cy={40 + Math.floor(i / 5) * ((CH - 80) / 9)} r={2} fill="#bfbfbf" />)
        : Array.from({ length: 63 }).map((_, i) => <circle key={i} className={i < 9 ? "r0" : undefined} cx={720 + (24 + (i % 9) * 174 - 720) * (vert ? 1 : kx0)} cy={40 + Math.floor(i / 9) * 170} r={2} fill="#bfbfbf" />)}
      {links.map((l, i) => { const [a, b] = [center(l.p), center(l.s)]; const [o, y] = linkState(l) as [number, boolean];
        void a; void b; return <line key={i} ref={(e) => { lineEls.current[i] = e; }} stroke={y ? "#ddff00" : "#000"} strokeWidth={1} strokeOpacity={o} />; })}
    </svg>
    <div className="hub" ref={(e) => { els.current.hub = e; }}><img src="/smart-logo.svg" alt="" /></div>
    {focus && <button className="reset" onClick={() => { setDur([1000, EASE_NET]); setFocus(null); setHov(null); }}>{T[lang].reset}</button>}
    {svc.map((s) => (
      <button key={s.name} className={`nd svc m11 ${s.on ? "on" : ""} ${s.dot ? "dot" : ""}`} ref={(e) => { els.current["s:" + s.name] = e; }} style={drg} onPointerDown={grab("s:" + s.name)}
        onMouseEnter={() => enterHover("s", s.name)} onMouseLeave={leave}
        onClick={() => { if (moved.current) return; if (focus === s.name && s.slug) { router.push(`/${lang}/services/${s.slug}`); return; } setDur([1000, EASE_NET]); setHov(null); setFocus(s.name); }}>
        <span style={{ opacity: s.dot ? 0 : 1, lineHeight: s.h === 34 ? "20px" : "16px" }}>{String(s.i + 1).padStart(2, "0")}&nbsp;&nbsp;{s.name}</span>
      </button>))}
    {prj.map((q) => { const m = q.mode; const img = q.p?.net; const mr = !!mir[q.name];
      const L = m === "hover" ? { ph: [-43, -43, 110, 8], nc: [73, -8], tt: 103, ty: -6, tg: 11 } : m === "focus" ? { ph: [-24, -24, 72, 5], nc: [54, 2], tt: 84, ty: 4, tg: 21 } : { ph: [0, 0, 24, 2.5], nc: [30, 2], tt: 60, ty: 4, tg: 21 };
      const tag = m === "hover" ? `${String(q.p?.services.length || 0).padStart(2, "0")} / 08` : (q.p?.services.join(" · ") || (lang === "it" ? "Servizi da definire" : "Services to be defined"));
      return (<Link key={q.name} href={`/${lang}/projects/${q.p?.slug}`} className="nd prj" ref={(e) => { els.current["p:" + q.name] = e; }} style={{ ...drg, zIndex: m === "hover" ? 6 : 4 }} onPointerDown={grab("p:" + q.name)} draggable={false}
        onClick={(e) => { e.preventDefault(); if (!moved.current) router.push(`/${lang}/projects/${q.p?.slug}`); }}
        onMouseEnter={() => enterHover("p", q.name)} onMouseLeave={leave}>
        <span className="ph" style={{ left: L.ph[0], top: L.ph[1], width: L.ph[2], height: L.ph[2], filter: `blur(${L.ph[3]}px)`, backgroundImage: img ? `url(${img})` : undefined }} />
        <span className="nc" style={{ left: mr ? 1 - L.nc[0] : L.nc[0], top: L.nc[1] }} />
        <span className="nm m11" style={{ left: (mr ? 1 - L.nc[0] : L.nc[0]) + 4, top: L.nc[1] + 2 }}>{q.p?.num}</span>
        <span className="tt m11" style={mr ? { left: "auto", right: L.tt, top: L.ty, textAlign: "right" } : { left: L.tt, top: L.ty }}>{q.name}</span>
        <span className="tg m11" style={mr ? { left: "auto", right: L.tt, top: L.ty + 17, textAlign: "right", opacity: m === "idle" ? 0 : 1 } : { left: L.tt, top: L.ty + 17, opacity: m === "idle" ? 0 : 1 }}>{tag}</span>
      </Link>); })}
  </section>);
}

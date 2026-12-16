"use client";
import { useEffect, useRef } from "react";
// 72 grey dots that morph between three formations, one family per service
const N = 72;
function shapes(kind: number): [number, number][][] {
  const grid = (c: number, r: number, w: number, h: number) => Array.from({ length: N }, (_, i) => [((i % c) / (c - 1) - 0.5) * w, (Math.floor(i / c) / (r - 1) - 0.5) * h] as [number, number]);
  const circle = (rad: number, turns = 1) => Array.from({ length: N }, (_, i) => { const a = (i / N) * Math.PI * 2 * turns; return [Math.cos(a) * rad, Math.sin(a) * rad] as [number, number]; });
  const spiral = () => Array.from({ length: N }, (_, i) => { const a = i * 0.45, r = 6 + i * 2.1; return [Math.cos(a) * r, Math.sin(a) * r] as [number, number]; });
  const wave = (amp: number, f: number) => Array.from({ length: N }, (_, i) => { const x = (i / (N - 1) - 0.5) * 320; return [x, Math.sin(x / 320 * Math.PI * f) * amp] as [number, number]; });
  const rand = (seed: number) => Array.from({ length: N }, (_, i) => { const s = Math.sin(i * 12.9898 + seed) * 43758.5453; const t = Math.sin(i * 78.233 + seed) * 12345.678; return [((s - Math.floor(s)) - 0.5) * 320, ((t - Math.floor(t)) - 0.5) * 200] as [number, number]; });
  const frame = (w: number, h: number) => Array.from({ length: N }, (_, i) => { const p = i / N * 2 * (w + h); let x, y; if (p < w) { x = p - w / 2; y = -h / 2; } else if (p < w + h) { x = w / 2; y = p - w - h / 2; } else if (p < 2 * w + h) { x = w / 2 - (p - w - h); y = h / 2; } else { x = -w / 2; y = h / 2 - (p - 2 * w - h); } return [x, y] as [number, number]; });
  const S = [
    [rand(1), frame(240, 160), grid(12, 6, 240, 110)],          // art direction
    [rand(2), grid(9, 8, 200, 160), circle(90)],                 // production
    [rand(3), circle(90), spiral()],                              // identity
    [grid(12, 6, 300, 140), frame(300, 180), grid(6, 12, 120, 200)], // website
    [rand(4), wave(50, 2), wave(70, 4)],                          // social
    [rand(5), frame(140, 140), circle(70)],                       // product dev
    [grid(18, 4, 320, 60), frame(200, 200), grid(8, 9, 160, 170)], // visual merch
    [rand(6), spiral(), circle(110)],                             // events
  ];
  return S[kind % S.length];
}
export default function Dots({ kind }: { kind: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!; const ctx = c.getContext("2d")!; const sh = shapes(kind);
    let raf = 0; const t0 = performance.now();
    const draw = (now: number) => {
      const dpr = window.devicePixelRatio || 1; const w = c.clientWidth, h = c.clientHeight;
      if (c.width !== w * dpr) { c.width = w * dpr; c.height = h * dpr; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h); ctx.fillStyle = "#9a9a9a";
      const T = ((now - t0) / 1000) % 9; const seg = Math.floor(T / 3), f = Math.min(1, (T % 3) / 1.6); const e = f < .5 ? 4 * f * f * f : 1 - Math.pow(-2 * f + 2, 3) / 2;
      const A = sh[seg], B = sh[(seg + 1) % 3]; const sc = Math.min(w / 380, h / 260);
      for (let i = 0; i < N; i++) { const x = A[i][0] + (B[i][0] - A[i][0]) * e, y = A[i][1] + (B[i][1] - A[i][1]) * e;
        ctx.beginPath(); ctx.arc(w / 2 + x * sc, h / 2 + y * sc, 3.2 * Math.max(.7, sc * .8), 0, Math.PI * 2); ctx.fill(); }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw); return () => cancelAnimationFrame(raf);
  }, [kind]);
  return <canvas ref={ref} style={{ width: "100%", height: "100%", display: "block" }} />;
}

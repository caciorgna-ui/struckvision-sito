"use client";
import { useEffect, useRef } from "react";
import DOTS from "@/lib/dots.json";
// Componente Figma "V11 Servizi a puntini": 72 puntini, Fase 1 → 2 → 3, pausa 0.35 s + transizione 1.5 s ease-in-out
const parse = (s: string) => s.split(";").map((p) => p.split(",").map(Number));
export default function Dots({ name }: { name: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ph = ((DOTS as Record<string, string[]>)[name] || DOTS["Art Direction"]).map(parse);
    const c = ref.current!, ctx = c.getContext("2d")!; const S = 480, K = 1.6, dpr = 2; c.width = S * dpr; c.height = S * dpr;
    const ease = (t: number) => (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
    let raf = 0; const t0 = performance.now(); const seg = 1850;
    const draw = (now: number) => {
      const el = Math.max(0, now - t0), k = Math.floor(el / seg) % 3, u = (el % seg) - 350; const f = u <= 0 ? 0 : ease(Math.min(1, u / 1500));
      const A = ph[k], B = ph[(k + 1) % 3];
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, S, S); ctx.fillStyle = "#999999";
      for (let i = 0; i < A.length; i++) { const a = A[i], b = B[i] || a; const x = (a[0] + (b[0] - a[0]) * f) * K, y = (a[1] + (b[1] - a[1]) * f) * K, r = 5 * K / 2; // tutti i puntini della stessa dimensione
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw); return () => cancelAnimationFrame(raf);
  }, [name]);
  return <canvas ref={ref} style={{ width: 480, height: 480, display: "block" }} />;
}

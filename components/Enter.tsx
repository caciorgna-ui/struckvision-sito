"use client";
import { useEffect, useRef } from "react";
// Replica lo stato Enter → Visible dei componenti Figma (sale di 30 px e appare, 0.8 s)
export default function Enter({ children, style, className = "", delay = 0, onView = false }: { children?: React.ReactNode; style?: React.CSSProperties; className?: string; delay?: number; onView?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { const el = ref.current!; const go = () => setTimeout(() => el.classList.add("in"), 10 + delay * 1000);
    if (!onView) { go(); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { go(); io.disconnect(); } }, { threshold: 0.1 }); io.observe(el); return () => io.disconnect(); }, [delay, onView]);
  return <div ref={ref} className={`enter ${className}`} style={style}>{children}</div>;
}

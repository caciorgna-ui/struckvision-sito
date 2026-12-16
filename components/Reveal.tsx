"use client";
import { useEffect, useRef } from "react";
export default function Reveal({ children, className = "", delay = 0, as: Tag = "div", style }: { children?: React.ReactNode; className?: string; delay?: number; as?: any; style?: React.CSSProperties }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`rv ${className}`} style={{ transitionDelay: `${delay}s`, ...style }}>{children}</Tag>;
}

"use client";
import { useEffect } from "react";

// Scroll controllato della home (solo da computer, con mouse o trackpad): un gesto = una sezione.
// Fermate: 0 animazione (logo) → 1 grafico al centro dello schermo → 2 footer verde.
// Sul telefono e sui tablet lo scroll resta libero.
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function HomeSnap() {
  useEffect(() => {
    const H = document.documentElement;
    if (H.classList.contains("ph") || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const stops = () => {
      const y = (sel: string) => { const e = document.querySelector(sel); return e ? Math.round(e.getBoundingClientRect().top + window.scrollY) : 0; };
      const max = H.scrollHeight - window.innerHeight;
      return [0, Math.min(max, y("#h-net")), max];
    };
    let busy = false, raf = 0, lastWheel = 0, prevAbs = 0, at = 0;
    const to = (k: number) => {
      const s = stops(), from = window.scrollY, dest = s[k];
      if (Math.abs(dest - from) < 2) { at = k; return; }
      const dur = Math.min(k, at) === 0 ? 1700 : 1100, t0 = performance.now(); // il primo passaggio contiene l'animazione: più lento
      busy = true; at = k;
      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / dur); window.scrollTo(0, from + (dest - from) * ease(t));
        if (t < 1) raf = requestAnimationFrame(step); else busy = false;
      };
      raf = requestAnimationFrame(step);
    };
    const go = (dir: number) => {
      const s = stops(), y = window.scrollY;
      let k = -1;
      if (dir > 0) k = s.findIndex((v) => v > y + 4); else s.forEach((v, i) => { if (v < y - 4) k = i; });
      if (k >= 0) to(k);
    };
    const menuOpen = () => !!document.querySelector(".menu.open");
    const wheel = (e: WheelEvent) => {
      if (menuOpen() || e.ctrlKey) return; // ctrl+rotella = zoom del browser
      e.preventDefault();
      const now = performance.now(), dy = e.deltaY * (e.deltaMode === 1 ? 16 : 1), a = Math.abs(dy);
      const quiet = now - lastWheel > 160, kick = a > 30 && a > prevAbs * 1.6; // nuovo gesto: dopo una pausa o un'accelerazione netta
      lastWheel = now; prevAbs = a;
      if (busy || a < 2 || !(quiet || kick)) return;
      go(Math.sign(dy));
    };
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement; if (menuOpen() || t.closest("input,textarea,select,[contenteditable]")) return;
      const d = ({ ArrowDown: 1, PageDown: 1, " ": e.shiftKey ? -1 : 1, ArrowUp: -1, PageUp: -1, End: 9, Home: -9 } as Record<string, number>)[e.key];
      if (!d) return; e.preventDefault(); if (busy) return;
      if (Math.abs(d) === 9) return to(d > 0 ? 2 : 0);
      go(d);
    };
    // dove siamo (per esempio dopo aver usato la barra di scorrimento o tornando indietro)
    const sync = () => { if (busy) return; const s = stops(), y = window.scrollY; let k = 0; s.forEach((v, i) => { if (Math.abs(v - y) < Math.abs(s[k] - y)) k = i; }); at = k; };
    const resize = () => { if (busy) return; const s = stops(); window.scrollTo(0, s[at]); };
    sync();
    window.addEventListener("wheel", wheel, { passive: false }); window.addEventListener("keydown", key);
    window.addEventListener("scroll", sync, { passive: true }); window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("wheel", wheel); window.removeEventListener("keydown", key); window.removeEventListener("scroll", sync); window.removeEventListener("resize", resize); };
  }, []);
  return null;
}

"use client";
import { useEffect } from "react";

// Scroll libero, tranne in fondo: appena si entra nella zona del footer verde (l'ultima schermata),
// un gesto verso il basso lo apre del tutto; verso l'alto torna alla fine della pagina.
// Rotella/trackpad: subito, a ogni nuovo gesto. Dito, tastiera, barra di scorrimento: quando lo scroll si ferma.
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function FooterSnap() {
  useEffect(() => {
    const H = document.documentElement;
    let busy = false, raf = 0, idle = 0, lastY = window.scrollY, dirDown = true;
    const zone = () => { const max = H.scrollHeight - window.innerHeight; return { max, F: Math.max(0, max - window.innerHeight) }; };
    const to = (dest: number) => {
      const from = window.scrollY; if (Math.abs(dest - from) < 2) return;
      const t0 = performance.now(), dur = 900; busy = true;
      const step = (now: number) => { const t = Math.min(1, (now - t0) / dur); window.scrollTo(0, from + (dest - from) * ease(t)); if (t < 1) raf = requestAnimationFrame(step); else { busy = false; lastY = window.scrollY; } };
      raf = requestAnimationFrame(step);
    };
    const menuOpen = () => !!document.querySelector(".menu.open");
    const wheel = (e: WheelEvent) => {
      if (menuOpen() || e.ctrlKey) return;
      const { max, F } = zone(), y = window.scrollY, dy = e.deltaY;
      if (busy) { if (y > F - 2) e.preventDefault(); return; }
      if (dy > 0 && y + dy > F + 1 && y < max - 1) { e.preventDefault(); to(max); return; }   // entra nel footer: aprilo tutto
      if (dy < 0 && y > F + 1) { e.preventDefault(); to(F); } // dal footer: torna alla fine della pagina
    };
    // dito, tastiera, barra: quando lo scroll si ferma a metà del footer, completa nella direzione presa
    const scroll = () => {
      const y = window.scrollY; if (y !== lastY) dirDown = y > lastY; lastY = y;
      if (busy) return; clearTimeout(idle);
      idle = window.setTimeout(() => { const { max, F } = zone(), yy = window.scrollY; if (!busy && yy > F + 1 && yy < max - 1) to(dirDown ? max : F); }, 140);
    };
    window.addEventListener("wheel", wheel, { passive: false }); window.addEventListener("scroll", scroll, { passive: true });
    return () => { cancelAnimationFrame(raf); clearTimeout(idle); window.removeEventListener("wheel", wheel); window.removeEventListener("scroll", scroll); };
  }, []);
  return null;
}

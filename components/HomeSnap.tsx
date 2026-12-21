"use client";
import { useEffect } from "react";

// Scroll controllato della home: computer (rotella/trackpad/tastiera), tablet e telefono (dito).
// 1) Prima schermata: la rotella/trackpad muove l'animazione avanti e indietro, al ritmo di chi scrolla (ci si può "giocare").
// 2) A personaggio completo, un nuovo gesto porta al grafico (al centro dello schermo); un altro al footer verde.
// 3) Tornando su dal grafico si ritrova il personaggio completo, e scrollando ancora su l'animazione torna al logo.
// Col dito: nell'animazione il trascinamento la muove; altrove uno swipe = una sezione.
// velocità dell'animazione rispetto allo scroll (0.5 = metà: servono il doppio di scatti/trascinamento)
const SLOW = 0.5;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function HomeSnap() {
  useEffect(() => {
    const H = document.documentElement;
    H.classList.add("snap"); // niente rimbalzo/ricarica tirando la pagina
    // la scena è alta 3 schermate: 1 = personaggio completo (fine animazione), 2 = grafico intero al centro
    const sh = () => { const e = document.querySelector("#h-stage") as HTMLElement | null; return e ? e.getBoundingClientRect().height / 3 : window.innerHeight; };
    const animEnd = () => Math.round(sh());
    const stops = () => { const max = H.scrollHeight - window.innerHeight; return [0, animEnd(), Math.min(max, Math.round(sh() * 2)), max]; };

    let busy = false, raf = 0, lastWheel = 0, prevAbs = 0;
    // scrub: lo scroll insegue dolcemente il punto indicato dalla rotella
    let scrubbing = false, target = 0, cur = 0, sraf = 0;
    const follow = () => {
      cur += (target - cur) * 0.2;
      if (Math.abs(target - cur) < 0.5) { cur = target; scrubbing = false; }
      window.scrollTo(0, cur);
      if (scrubbing) sraf = requestAnimationFrame(follow);
    };
    const scrub = (dy: number) => {
      const E = animEnd();
      if (!scrubbing) { cur = window.scrollY; target = cur; scrubbing = true; sraf = requestAnimationFrame(follow); }
      target = Math.max(0, Math.min(E, target + dy));
    };
    const to = (dest: number, dur = 1100) => {
      cancelAnimationFrame(sraf); scrubbing = false;
      const from = window.scrollY; if (Math.abs(dest - from) < 2) return;
      const t0 = performance.now(); busy = true;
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
      if (k >= 0) to(s[k]);
    };
    const menuOpen = () => !!document.querySelector(".menu.open");
    const wheel = (e: WheelEvent) => {
      if (menuOpen() || e.ctrlKey) return; // ctrl+rotella = zoom del browser
      e.preventDefault();
      const now = performance.now(), dy = e.deltaY * (e.deltaMode === 1 ? 16 : 1), a = Math.abs(dy);
      const quiet = now - lastWheel > 160, kick = a > 30 && a > prevAbs * 1.6; // nuovo gesto: dopo una pausa o un'accelerazione netta
      lastWheel = now; prevAbs = a;
      if (busy || a < 1) return;
      const E = animEnd(), y = scrubbing ? target : window.scrollY, dir = Math.sign(dy);
      // dentro l'animazione: la rotella la muove direttamente
      if ((dir > 0 && y < E - 1) || (dir < 0 && y > 0 && y <= E + 1)) { scrub(dy * SLOW); return; }
      // altrove (o a personaggio completo): un nuovo gesto = una sezione
      if (!(quiet || kick)) return;
      go(dir);
    };
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement; if (menuOpen() || t.closest("input,textarea,select,[contenteditable]")) return;
      const d = ({ ArrowDown: 1, PageDown: 1, " ": e.shiftKey ? -1 : 1, ArrowUp: -1, PageUp: -1, End: 9, Home: -9 } as Record<string, number>)[e.key];
      if (!d) return; e.preventDefault(); if (busy) return;
      const s = stops();
      if (Math.abs(d) === 9) return to(d > 0 ? s[3] : 0, 1400);
      const E = s[1], y = scrubbing ? target : window.scrollY;
      if ((e.key === "ArrowDown" && y < E - 1) || (e.key === "ArrowUp" && y > 0 && y <= E + 1)) return scrub(d * E / 8 * SLOW); // frecce: l'animazione a piccoli passi
      go(d);
    };
    // dito
    let ty = 0, ty0 = 0, tOn = false, tScrub = false;
    const tStart = (e: TouchEvent) => {
      const t = e.target as Element;
      tOn = e.touches.length === 1 && !menuOpen() && !t.closest(".net .nd"); // trascinare i punti del grafico resta possibile
      if (!tOn) return; ty = ty0 = e.touches[0].clientY; tScrub = false;
    };
    const tMove = (e: TouchEvent) => {
      if (!tOn) return; e.preventDefault();
      const y = e.touches[0].clientY, dy = (ty - y) * 1.4 * SLOW; ty = y;
      if (busy || Math.abs(dy) < 0.5) return;
      const E = animEnd(), cy = scrubbing ? target : window.scrollY, dir = Math.sign(dy);
      if ((dir > 0 && cy < E - 1) || (dir < 0 && cy > 0 && cy <= E + 1)) { tScrub = true; scrub(dy); }
    };
    const tEnd = () => {
      if (!tOn) return; tOn = false;
      const d = ty0 - ty;
      if (!busy && !tScrub && Math.abs(d) > 40) go(Math.sign(d));
    };
    window.addEventListener("wheel", wheel, { passive: false }); window.addEventListener("keydown", key);
    document.addEventListener("touchstart", tStart, { passive: true }); document.addEventListener("touchmove", tMove, { passive: false });
    document.addEventListener("touchend", tEnd); document.addEventListener("touchcancel", tEnd);
    return () => {
      cancelAnimationFrame(raf); cancelAnimationFrame(sraf); H.classList.remove("snap");
      window.removeEventListener("wheel", wheel); window.removeEventListener("keydown", key);
      document.removeEventListener("touchstart", tStart); document.removeEventListener("touchmove", tMove);
      document.removeEventListener("touchend", tEnd); document.removeEventListener("touchcancel", tEnd);
    };
  }, []);
  return null;
}

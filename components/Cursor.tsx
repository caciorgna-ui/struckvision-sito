"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// Cursore custom del vecchio sito (struckvision.com), stesso disegno e stesso comportamento:
// - mirino a croce 16 px che segue il mouse quasi subito + pallino che lo segue appena dietro, in negativo sullo sfondo;
// - su link/pulsanti/campi: il mirino ruota di 180° e si ingrandisce, le linee si accorciano, il pallino diventa un ovale;
// - al clic si rimpicciolisce e torna con un piccolo rimbalzo; sparisce quando il mouse esce dalla finestra;
// - [data-hide-cursor] lo nasconde; su schermi touch non c'è.
// È creato direttamente dentro <html> (fuori dal body) per non subire lo zoom del body.
const INTERACTIVE = "a,button,[role=button],input,textarea,select";

export default function Cursor() {
  const x = useRef<HTMLDivElement | null>(null), f = useRef<HTMLDivElement | null>(null);
  const path = usePathname();

  // cambio pagina: torna allo stato normale (come nel vecchio sito)
  useEffect(() => { [x.current, f.current].forEach((e) => e?.classList.remove("hv", "clk")); }, [path]);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const host = document.createElement("div"); host.className = "cc-host";
    host.innerHTML = '<div class="cc-x"><div class="cc-xi"><i class="h"></i><i class="v"></i><i class="c"></i></div></div><div class="cc-f"><div class="cc-fi"><div class="cc-fo"><i></i></div></div></div>';
    document.documentElement.appendChild(host); document.documentElement.classList.add("cc");
    const X = host.firstElementChild as HTMLDivElement, F = host.lastElementChild as HTMLDivElement;
    x.current = X; f.current = F;
    const m = { x: innerWidth / 2, y: innerHeight / 2 }, a = { ...m }, b = { ...m };
    let raf = 0, last = performance.now(), seen = false;
    // inseguimento esponenziale con le costanti misurate sul vecchio sito (gsap.to ripartito a ogni frame):
    // mirino ~42 ms, pallino ~110 ms (metà strada in ~90 ms, quasi arrivato in ~200 ms)
    const step = (v: { x: number; y: number }, tau: number, dt: number) => {
      const k = 1 - Math.exp(-dt / tau);
      v.x += (m.x - v.x) * k; v.y += (m.y - v.y) * k;
    };
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1); last = now;
      step(a, 0.042, dt); step(b, 0.11, dt);
      X.style.transform = `translate3d(${a.x}px,${a.y}px,0) translate(-50%,-50%)`;
      F.style.transform = `translate3d(${b.x}px,${b.y}px,0) translate(-50%,-50%)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const both = (fn: (e: HTMLElement) => void) => { fn(X); fn(F); };
    const move = (e: MouseEvent) => {
      m.x = e.clientX; m.y = e.clientY;
      if (!seen) { seen = true; a.x = b.x = m.x; a.y = b.y = m.y; both((n) => n.classList.add("in")); }
    };
    const over = (e: MouseEvent) => {
      const t = e.target as Element; if (!(t instanceof Element)) return;
      if (t.closest("[data-hide-cursor]")) return both((n) => n.classList.add("hide"));
      if (t.closest(INTERACTIVE)) both((n) => { n.classList.add("hv"); n.classList.remove("clk"); });
    };
    const out = (e: MouseEvent) => {
      const t = e.target as Element; if (!(t instanceof Element)) return;
      if (t.closest("[data-hide-cursor]")) return both((n) => n.classList.remove("hide"));
      if (t.closest(INTERACTIVE)) both((n) => n.classList.remove("hv", "clk"));
    };
    const down = () => both((n) => n.classList.add("dn"));
    let upT = 0;
    const up = () => { both((n) => { n.classList.remove("dn"); n.classList.add("up"); if (n.classList.contains("hv")) n.classList.add("clk"); }); clearTimeout(upT); upT = window.setTimeout(() => both((n) => n.classList.remove("up")), 260); };
    const leave = () => both((n) => n.classList.add("out"));
    const enter = () => both((n) => n.classList.remove("out"));
    addEventListener("mousemove", move); addEventListener("mousedown", down); addEventListener("mouseup", up);
    document.addEventListener("mouseover", over); document.addEventListener("mouseout", out);
    document.documentElement.addEventListener("mouseleave", leave); document.documentElement.addEventListener("mouseenter", enter);
    return () => {
      cancelAnimationFrame(raf); clearTimeout(upT); host.remove(); document.documentElement.classList.remove("cc"); x.current = f.current = null;
      removeEventListener("mousemove", move); removeEventListener("mousedown", down); removeEventListener("mouseup", up);
      document.removeEventListener("mouseover", over); document.removeEventListener("mouseout", out);
      document.documentElement.removeEventListener("mouseleave", leave); document.documentElement.removeEventListener("mouseenter", enter);
    };
  }, []);

  return null;
}

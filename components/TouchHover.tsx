"use client";
import { useEffect } from "react";
// Su schermi touch non esiste l'hover: gli stessi effetti (colore, mirino, descrizioni) si attivano da soli
// sull'elemento più vicino al centro dello schermo mentre si scorre — uno alla volta, come col mouse.
export default function TouchHover() {
  useEffect(() => {
    return; // disattivato: niente legato allo scorrimento
    if (!window.matchMedia("(hover: none)").matches) return;
    document.documentElement.classList.add("touch");
    let raf = 0;
    const pick = (els: Element[], score: (r: DOMRect) => number) => {
      let best: Element | null = null, bs = Infinity;
      els.forEach((el) => { const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) return; const s = score(r); if (s < bs) { bs = s; best = el; } });
      els.forEach((el) => el.classList.toggle("hv", el === best));
    };
    const update = () => {
      raf = 0; const cy = innerHeight / 2, cx = innerWidth / 2;
      const byCenter = (r: DOMRect) => Math.abs(r.top + r.height / 2 - cy) + Math.abs(r.left + r.width / 2 - cx) * 0.5;
      pick([...document.querySelectorAll(".srow")], byCenter);
      pick([...document.querySelectorAll(".cell")], byCenter);
      document.querySelectorAll(".pcards").forEach((box) => { const b = box.getBoundingClientRect(), m = b.left + b.width / 2;
        pick([...box.querySelectorAll(".pcard")], (r) => Math.abs(r.left + r.width / 2 - m)); });
    };
    const req = () => { if (!raf) raf = requestAnimationFrame(update); };
    document.addEventListener("scroll", req, { capture: true, passive: true });
    window.addEventListener("resize", req);
    const mo = new MutationObserver(req); mo.observe(document.body, { childList: true, subtree: true });
    const iv = setInterval(req, 700); // segue anche gli elementi che si muovono da soli (slider in entrata)
    req();
    return () => { document.removeEventListener("scroll", req, { capture: true }); window.removeEventListener("resize", req); mo.disconnect(); clearInterval(iv); cancelAnimationFrame(raf); };
  }, []);
  return null;
}

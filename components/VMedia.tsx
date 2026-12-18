"use client";
import { useEffect, useRef } from "react";

// Video al posto della foto in una cella: parte quando entra nello schermo;
// passando sopra la cella (o toccandola su telefono) compare la versione con gli accenti giallo Struck.
export default function VMedia({ src, blur }: { src: string; blur?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = ref.current!, v = box.querySelector<HTMLVideoElement>("video.b")!, h = box.querySelector<HTMLVideoElement>("video.h");
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { rootMargin: /^https?:\/\//.test(src) ? "900px" : "200px" });  // i video del pannello partono già prima di entrare nello schermo
    io.observe(v);
    const sync = () => { if (h?.src && Math.abs(h.currentTime - v.currentTime) > 0.1) h.currentTime = v.currentTime; };
    v.addEventListener("timeupdate", sync);
    const cell = box.parentElement!;
    const on = (show: boolean) => { if (!h) return; if (show) { if (!h.src) h.src = h.dataset.src!; h.currentTime = v.currentTime; h.play().catch(() => {}); box.classList.add("on"); } else { box.classList.remove("on"); setTimeout(() => { if (!box.classList.contains("on")) h.pause(); }, 600); } };
    const en = () => on(true), lv = () => on(false), tap = () => { if (matchMedia("(hover: none)").matches) on(!box.classList.contains("on")); };
    cell.addEventListener("mouseenter", en); cell.addEventListener("mouseleave", lv); cell.addEventListener("click", tap);
    return () => { io.disconnect(); v.removeEventListener("timeupdate", sync); cell.removeEventListener("mouseenter", en); cell.removeEventListener("mouseleave", lv); cell.removeEventListener("click", tap); };
  }, []);
  // Video caricato dal pannello (indirizzo completo): niente versione hover né poster
  if (/^https?:\/\//.test(src)) return (<div ref={ref} className={"vm" + (blur ? " vm-blur" : "")}>
    <video className="b" src={src} muted loop playsInline autoPlay preload="auto" />
  </div>);
  const base = `/video/impresoft/${src}`;
  return (<div ref={ref} className={"vm" + (blur ? " vm-blur" : "")}>
    <video className="b" src={`${base}.mp4`} poster={`/video/impresoft/${src.includes("/") ? src.split("/")[0] + "/p/" + src.split("/")[1] : "p/" + src}.jpg`} muted loop playsInline preload="none" />
    {!blur && <video className="h" data-src={`${base}_hover.mp4`} muted loop playsInline preload="none" />}
  </div>);
}

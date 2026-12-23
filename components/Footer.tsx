"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { T, type Lang } from "@/lib/i18n";
import Clock from "./Clock";

// Footer verde fluo a tutto schermo (reference: casamomo.at), uguale su tutte le pagine.
// - La barra verde in basso con la scritta che scorre c'è su ogni pagina.
// - Arrivando in fondo il footer si scopre dal basso (resta fermo e viene rivelato), così la barra sembra allargarsi
//   fino a riempire lo schermo; la scritta della barra cresce fino a diventare la scritta grande in fondo al footer.
// - Barra e scritta grande sono la stessa scritta: scorrono in sincronia e rallentano man mano che la scritta cresce.
const PHRASE = "Some people like it, others feel struck!   •   ";

export default function Footer({ lang }: { lang: Lang }) {
  const t = T[lang];
  const idx: [string, string][] = [["about", t.about], ["services", t.services], ["projects", t.projects], ["community", t.community]];
  const box = useRef<HTMLElement>(null), bar = useRef<HTMLDivElement>(null), barTx = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const B = box.current!, BR = bar.current!, BT = barTx.current!, C = cv.current!, ctx = C.getContext("2d")!, H = document.documentElement;
    let raf = 0, last = performance.now(), phase = 0, ready = false, big = 220, base0 = -1, x0 = -1;
    const font = (px: number) => `400 ${px}px "Neue Montreal", Helvetica, Arial, sans-serif`;
    document.fonts?.ready.then(() => { ready = true; base0 = -1; }); // rimisura la barra col font giusto
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      const vh = window.innerHeight;
      const top = B.getBoundingClientRect().top, bh = BR.getBoundingClientRect().height || 28;
      // finché la parte scoperta del footer è più bassa della barra, resta la barra (niente fascia che si assottiglia);
      // da lì la scritta cresce partendo esattamente da quella della barra
      const shown = vh - top, q = Math.max(0, Math.min(1, (shown - bh) / Math.max(1, vh - bh)));
      if (base0 < 0) { // linea di base e inizio della scritta nella barra, misurati una volta (px del layout)
        const z = parseFloat(getComputedStyle(H).getPropertyValue("--z")) || 1, sp = BT.firstElementChild as HTMLElement | null;
        if (sp) { const pr = document.createElement("i"); pr.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline"; sp.prepend(pr);
          base0 = (BR.getBoundingClientRect().bottom - pr.getBoundingClientRect().top) / z; pr.remove(); x0 = BT.offsetLeft; }
      }
      big = H.classList.contains("ph") ? 132 : 220;
      const size = 14 + (big - 14) * q; // dimensione attuale della scritta, in px del layout
      // larghezza di una frase alla dimensione attuale (in px del layout)
      ctx.font = font(size); const pw = ready ? ctx.measureText(PHRASE).width : size * 22;
      phase = (phase + dt * (230 + (60 - 230) * q) / Math.max(1, pw)) % 1; // velocità in px/s: 230 nella barra (come prima), 60 a scritta piena
      // barra: visibile finché il footer non comincia a scoprirsi
      BR.style.opacity = shown < bh + 0.5 ? "1" : "0";
      const bw = BT.firstElementChild ? (BT.firstElementChild as HTMLElement).offsetWidth : 0;
      BT.style.transform = `translate3d(${-phase * bw}px,0,0)`;
      H.classList.toggle("ftr-full", q > 0.9);
      if (shown < bh + 0.5) return;
      // scritta grande su canvas (niente livelli giganti da ridisegnare)
      const r = C.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.round(r.width * d), h = Math.round(r.height * d);
      if (C.width !== w || C.height !== h) { C.width = w; C.height = h; }
      const k = (r.width / C.offsetWidth) * d; // px del layout → px del canvas (zoom del body × densità)
      ctx.setTransform(k, 0, 0, k, 0, 0); ctx.clearRect(0, 0, C.width, C.height);
      ctx.font = font(size); ctx.fillStyle = "#000"; ctx.textBaseline = "alphabetic";
      const ch = C.offsetHeight, base = ch - Math.max(base0 > 0 ? base0 : 9, 0.22 * size + 8 * q); // linea di base: come nella barra, poi sale quanto serve a non tagliare le lettere
      const lw = C.offsetWidth; let x = (x0 >= 0 ? x0 : 16) - phase * pw;
      while (x < lw) { ctx.fillText(PHRASE, x, base); x += pw; }
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); H.classList.remove("ftr-full"); };
  }, []);

  return (<>
    <footer className="ftr2" ref={box}>
      <div className="ftr2-in">
        <img src="/smart-logo.svg" alt="Struck Vision" className="f-logo" />
        <div className="f-name t16m">Struck Vision</div>
        <div className="f-claim t14">Some people like it, others feel struck!</div>
        <div className="f-col f-c1">
          <div className="m10 f-k">{t.index}</div>
          {idx.map(([k, l], i) => <Link key={k} href={`/${lang}/${k}`} className="f-idx"><span className="m10">{String(i + 1).padStart(2, "0")}</span><span className="t14">{l}</span></Link>)}
        </div>
        <div className="f-col f-c2">
          <div className="m10 f-k">{t.studios}</div>
          <div className="t14">Milano</div><div className="m10 f-k2">45.4642° N, 9.1900° E</div>
          <div className="t14" style={{ marginTop: 8 }}>Civitanova Marche</div><div className="m10 f-k2">43.3070° N, 13.7300° E</div>
        </div>
        <div className="f-col f-c3">
          <Link href={`/${lang}/contact`} className="m10 f-k">{t.contact}</Link>
          <a className="t14" href="mailto:info@struckvision.com">info@struckvision.com</a>
          <a className="t14" href="https://www.instagram.com/struckvision" target="_blank">Instagram ↗</a>
          <Link className="t14" style={{ fontWeight: 500 }} href={`/${lang}/contact`}>{t.work}</Link>
        </div>
        <div className="f-bot">
          <div className="f-rule" />
          <div className="m10 f-copy">© 2026 Struck Vision</div>
          <div className="f-clock"><Clock left={0} top={0} /></div>
        </div>
        <canvas className="f-big" ref={cv} aria-hidden />
      </div>
    </footer>
    <div className="marquee t14" ref={bar} aria-hidden><div ref={barTx} style={{ whiteSpace: "pre", animation: "none" }}>{Array.from({ length: 12 }, (_, i) => <span key={i}>{PHRASE}</span>)}</div></div>
  </>);
}

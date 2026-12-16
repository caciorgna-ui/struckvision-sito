"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { form } from "@/lib/content";
import { useSite } from "./SiteData";
import type { Lang } from "@/lib/i18n";
// Componente Figma "V10 form": posizioni assolute, pallini che si mettono in fila a ogni campo compilato e spariscono all'invio
const SENT = { en: "REQUEST SENT — THANK YOU, WE'LL REPLY WITHIN 48 HOURS", it: "RICHIESTA INVIATA — GRAZIE, TI RISPONDIAMO ENTRO 48 ORE" };
export default function ContactForm({ lang }: { lang: Lang }) {
  const { services } = useSite();
  const f = form[lang]; const it = lang === "it";
  const [v, setV] = useState({ name: "", service: "", company: "", email: "", phone: "", site: "", msg: "" });
  const [svc, setSvc] = useState<string[]>([]); const [timing, setTiming] = useState(""); const [priv, setPriv] = useState(false); const [sent, setSent] = useState(false);
  const done = [v.name, v.service, v.company, /\S+@\S+\.\S+/.test(v.email) ? "x" : "", v.phone.length > 4 ? "x" : "", v.site.length > 1 ? "x" : "", svc.length ? "x" : "", timing, v.msg.length > 3 ? "x" : "", priv ? "x" : ""].filter(Boolean).length;
  const date = useMemo(() => new Date().toLocaleDateString("it-IT", { day: "2-digit", month: "2-digit", year: "numeric" }).replace(/\//g, "."), []);
  const panel = useRef<HTMLDivElement>(null); const prog = useRef(0); prog.current = sent ? -1 : done;
  useEffect(() => {
    // il pannello può essere verticale (desktop) o orizzontale (smartphone): tutto si calcola dalle sue misure
    const el = panel.current!; const dots = Array.from(el.querySelectorAll<HTMLElement>(".fdot"));
    const W = () => el.clientWidth, H = () => el.clientHeight, rowY = () => (H() > 400 ? 52 : 44), top = () => rowY() + 38;
    const st = dots.map(() => ({ x: 24 + Math.random() * (W() - 48), y: top() + Math.random() * (H() - top() - 24), vx: (Math.random() - .5) * .6, vy: (Math.random() - .5) * .6, cx: W() / 2, cy: H() / 2 }));
    let raf = 0; const tick = () => { const p = prog.current, w = W(), h = H();
      dots.forEach((d, i) => { const s = st[i]; s.x += s.vx; s.y += s.vy; if (s.x < 24 || s.x > w - 24) s.vx *= -1; if (s.y < top() || s.y > h - 24) s.vy *= -1;
        let tx = s.x, ty = s.y, op = 1; const sz = d.offsetWidth;
        if (i < 10 && p > i) { tx = 24 + i * ((w - 48) / 9); ty = rowY(); }
        if (i >= 10 && p >= Math.ceil((i - 9) * 10 / 12)) op = 0; if (p < 0) op = 0;
        s.cx += (tx - s.cx) * .08; s.cy += (ty - s.cy) * .08; d.style.transform = `translate(${s.cx - sz / 2}px, ${s.cy - sz / 2}px)`; d.style.opacity = String(op); });
      raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, []);
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setV({ ...v, [k]: e.target.value });
  const submit = () => { if (!priv) return; setSent(true);
    const body = Object.entries({ ...v, services: svc.join(", "), timing }).map(([k, x]) => `${k}: ${x}`).join("\n");
    window.location.href = `mailto:info@struckvision.com?subject=${encodeURIComponent("New project — " + v.name)}&body=${encodeURIComponent(body)}`; };
  const rows: [string, keyof typeof v, string, number][] = [[f["K AZIENDA"], "company", f["Valore AZIENDA"], 172], [f["K EMAIL"], "email", f["Valore EMAIL"], 208], [f["K TELEFONO"], "phone", f["Valore TELEFONO"], 244], [f["K SITO / IG"], "site", f["Valore SITO / IG"], 280]];
  const K = (label: string, y: number) => (<><div className="chip" style={{ left: 24, top: y, width: 144, height: 28 }} /><div className="abs m10" style={{ left: 32, top: y + 8 }}>{label}</div></>);
  return (<div className="abs" style={{ left: 0, top: 40, width: 1440, height: 860 }}>
    <div className="abs cf-form" style={{ left: 0, top: 0, width: 940, height: 700 }}>
    <div className="abs m10 g9" style={{ left: 24, top: 40 }}>{sent ? (it ? "INVIO…" : "SENDING…") : f.Kicker}</div>
    {[f["L N°"], f["L NOME E COGNOME"], f["L SERVIZIO"], f["L DATA"]].map((k: string, i: number) => <div key={k}><div className="chip" style={{ left: 24 + i * 234, top: 72, width: 210, height: 20 }} /><div className="abs m10" style={{ left: 32 + i * 234, top: 76 }}>{k}</div></div>)}
    <div className="abs" style={{ left: 24, top: 96, width: 912, height: 28, background: sent ? "#000" : "var(--g2)" }} />
    <div className="abs m10" style={{ left: 32, top: 104, color: sent ? "#fff" : "#000" }}>NEW</div>
    {sent ? <div className="abs m10" style={{ left: 266, top: 104, color: "#fff" }}>{SENT[lang]}</div> : <>
      <div className="fld" style={{ left: 258, top: 96, width: 210, height: 28 }}><input value={v.name} onChange={set("name")} placeholder={f["Valore NOME"]} /></div>
      <div className="fld" style={{ left: 492, top: 96, width: 210, height: 28 }}><input value={v.service} onChange={set("service")} placeholder={f["Valore SERVIZIO"]} /></div></>}
    <div className="abs m10" style={{ left: 734, top: 104, color: sent ? "#fff" : "#000" }}>{date}</div>
    <div className="abs m10 g9" style={{ left: 24, top: 148 }}>{f["L dettagli"]}</div>
    {rows.map(([k, key, ph, y]) => <div key={key}>{K(k, y)}<div className="fld" style={{ left: 192, top: y, width: 744, height: 28 }}><input value={v[key]} onChange={set(key)} placeholder={ph} type={key === "email" ? "email" : "text"} /></div></div>)}
    {K(f["K SERVIZI"], 316)}
    {services.map((s, i) => { const on = svc.includes(s.title); return <button key={s.slug} className={`opt m10 ${on ? "sel" : ""}`} style={{ left: 192 + (i % 4) * 188, top: 316 + Math.floor(i / 4) * 36, width: 180 }} onClick={() => setSvc(on ? svc.filter((q) => q !== s.title) : [...svc, s.title])}><span>[{on ? "■" : " "}]</span><span>{s.title}</span></button>; })}
    {K(f["K TEMPI"], 396)}
    {(f.timing as string[]).map((x, i) => <button key={x} className={`opt m10 ${timing === x ? "sel" : ""}`} style={{ left: 192 + i * 188, top: 396, width: 180 }} onClick={() => setTiming(x)}><span>[{timing === x ? "■" : " "}]</span><span>{x}</span></button>)}
    {K(f["K MESSAGGIO"], 432)}
    <div className="fld" style={{ left: 192, top: 432, width: 744, height: 140 }}><textarea value={v.msg} onChange={set("msg")} placeholder={f["Valore MESSAGGIO"]} /></div>
    {K(f["K PRIVACY"], 592)}
    <button className={`opt m10 ${priv ? "sel" : ""}`} style={{ left: 192, top: 592 }} onClick={() => setPriv(!priv)}><span>[{priv ? "■" : " "}]</span><span>{f.privacyTxt}</span></button>
    <button className="abs m10" style={{ left: 192, top: 636, height: 28, padding: "8px 16px 7px", background: priv ? "#000" : "var(--ln)", color: "#fff" }} onClick={submit}>{sent ? (it ? "INVIATO ✓" : "SENT ✓") : f.send}</button>
    <a className="abs m10 g9" style={{ left: 343, top: 644 }} href="mailto:info@struckvision.com">{f.Alt}</a>
    </div>
    <div ref={panel} className="abs cf-panel" style={{ left: 960, top: 72, width: 456, height: 608, border: "1px solid var(--ln)", overflow: "hidden" }}>
      <div className="abs m10 g9" style={{ left: 12, top: 12 }}>{sent ? 10 : done} / 10</div>
      {Array.from({ length: 22 }).map((_, i) => { const s = i < 10 ? 12 : [9, 10, 11, 13, 14, 15][i % 6]; return <span key={i} className="fdot" style={{ width: s, height: s }} />; })}
    </div>
  </div>);
}
// Versione mobile: pannello dei pallini in alto, campi in colonna
export function MContactForm({ lang }: { lang: Lang }) {
  const { services } = useSite();
  const f = form[lang]; const it = lang === "it";
  const [v, setV] = useState({ name: "", service: "", company: "", email: "", phone: "", site: "", msg: "" });
  const [svc, setSvc] = useState<string[]>([]); const [timing, setTiming] = useState(""); const [priv, setPriv] = useState(false); const [sent, setSent] = useState(false);
  const done = [v.name, v.service, v.company, /\S+@\S+\.\S+/.test(v.email) ? "x" : "", v.phone.length > 4 ? "x" : "", v.site.length > 1 ? "x" : "", svc.length ? "x" : "", timing, v.msg.length > 3 ? "x" : "", priv ? "x" : ""].filter(Boolean).length;
  const panel = useRef<HTMLDivElement>(null); const prog = useRef(0); prog.current = sent ? -1 : done;
  useEffect(() => {
    const el = panel.current!; const dots = Array.from(el.querySelectorAll<HTMLElement>(".fdot"));
    const st = dots.map(() => ({ x: Math.random(), y: .3 + Math.random() * .65, vx: (Math.random() - .5) * .002, vy: (Math.random() - .5) * .003, cx: 0, cy: 0 }));
    let raf = 0; const tick = () => { const W = el.clientWidth, H = el.clientHeight, p = prog.current;
      dots.forEach((d, i) => { const s = st[i]; s.x += s.vx; s.y += s.vy; if (s.x < .05 || s.x > .95) s.vx *= -1; if (s.y < .3 || s.y > .95) s.vy *= -1;
        let tx = s.x * W, ty = s.y * H, op = 1; const sz = d.offsetWidth;
        if (i < 10 && p > i) { tx = 16 + i * ((W - 32) / 9); ty = 40; }
        if (i >= 10 && p >= Math.ceil((i - 9) * 10 / 12)) op = 0; if (p < 0) op = 0;
        s.cx += (tx - s.cx) * .08; s.cy += (ty - s.cy) * .08; d.style.transform = `translate(${s.cx - sz / 2}px, ${s.cy - sz / 2}px)`; d.style.opacity = String(op); });
      raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, []);
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setV({ ...v, [k]: e.target.value });
  const submit = () => { if (!priv) return; setSent(true); const body = Object.entries({ ...v, services: svc.join(", "), timing }).map(([k, x]) => `${k}: ${x}`).join("\n");
    window.location.href = `mailto:info@struckvision.com?subject=${encodeURIComponent("New project — " + v.name)}&body=${encodeURIComponent(body)}`; };
  const F = (label: string, key: keyof typeof v, ph: string, area = false) => <label><span className="m-chip m10">{label}</span>{area ? <textarea className="m10" rows={5} value={v[key]} onChange={set(key)} placeholder={ph} /> : <input className="m10" value={v[key]} onChange={set(key)} placeholder={ph} />}</label>;
  return (<div className="m-wrap m-top m-page">
    <div ref={panel} className="m-fpanel">
      <div className="abs m10 g9" style={{ left: 10, top: 10 }}>{sent ? 10 : done} / 10</div>
      {Array.from({ length: 22 }).map((_, i) => { const s = i < 10 ? 10 : [7, 8, 9, 11, 12][i % 5]; return <span key={i} className="fdot" style={{ width: s, height: s }} />; })}
    </div>
    <div className="mform">
      <div className="m10 g9">{sent ? SENT[lang] : f.Kicker}</div>
      {F(f["L NOME E COGNOME"], "name", f["Valore NOME"])}{F(f["L SERVIZIO"], "service", f["Valore SERVIZIO"])}
      {F(f["K AZIENDA"], "company", f["Valore AZIENDA"])}{F(f["K EMAIL"], "email", f["Valore EMAIL"])}{F(f["K TELEFONO"], "phone", f["Valore TELEFONO"])}{F(f["K SITO / IG"], "site", f["Valore SITO / IG"])}
      <span className="m-chip m10 k">{f["K SERVIZI"]}</span>
      <div className="m-grid2">{services.map((s) => { const on = svc.includes(s.title); return <button key={s.slug} className={`mopt m10 ${on ? "sel" : ""}`} onClick={() => setSvc(on ? svc.filter((q) => q !== s.title) : [...svc, s.title])}>[{on ? "■" : " "}] {s.title}</button>; })}</div>
      <span className="m-chip m10 k">{f["K TEMPI"]}</span>
      <div className="m-grid2">{(f.timing as string[]).map((x) => <button key={x} className={`mopt m10 ${timing === x ? "sel" : ""}`} onClick={() => setTiming(x)}>[{timing === x ? "■" : " "}] {x}</button>)}</div>
      {F(f["K MESSAGGIO"], "msg", f["Valore MESSAGGIO"], true)}
      <button className={`mopt m10 ${priv ? "sel" : ""}`} onClick={() => setPriv(!priv)}>[{priv ? "■" : " "}] {f.privacyTxt}</button>
      <button className="msend m10" style={{ background: priv ? "#000" : "var(--ln)" }} onClick={submit}>{sent ? (it ? "INVIATO ✓" : "SENT ✓") : f.send}</button>
      <a className="m10 g9" href="mailto:info@struckvision.com">{f.Alt}</a>
    </div>
  </div>);
}

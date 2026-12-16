"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { form, services } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
const SENT = { en: "REQUEST SENT — THANK YOU, WE'LL REPLY WITHIN 48 HOURS", it: "RICHIESTA INVIATA — GRAZIE, TI RISPONDIAMO ENTRO 48 ORE" };
export default function ContactForm({ lang }: { lang: Lang }) {
  const f = form[lang];
  const [v, setV] = useState({ name: "", service: "", company: "", email: "", phone: "", site: "", msg: "" });
  const [svc, setSvc] = useState<string[]>([]); const [timing, setTiming] = useState(""); const [priv, setPriv] = useState(false); const [sent, setSent] = useState(false);
  const done = [v.name, v.service, v.company, /\S+@\S+\.\S+/.test(v.email) ? "x" : "", v.phone.length > 4 ? "x" : "", v.site.length > 1 ? "x" : "", svc.length ? "x" : "", timing, v.msg.length > 3 ? "x" : "", priv ? "x" : ""].filter(Boolean).length;
  const date = useMemo(() => new Date().toLocaleDateString("it-IT").replace(/\//g, "."), []);
  const panel = useRef<HTMLDivElement>(null); const prog = useRef(0); prog.current = sent ? -1 : done;
  useEffect(() => {
    const el = panel.current!; const dots = Array.from(el.querySelectorAll<HTMLElement>(".fd"));
    const st = dots.map((_, i) => ({ x: Math.random(), y: 0.15 + Math.random() * 0.8, vx: (Math.random() - .5) * .002, vy: (Math.random() - .5) * .002, cx: 0, cy: 0 }));
    let raf = 0; const tick = () => { const W = el.clientWidth, H = el.clientHeight; const p = prog.current;
      dots.forEach((d, i) => { const s = st[i]; s.x += s.vx; s.y += s.vy; if (s.x < .04 || s.x > .96) s.vx *= -1; if (s.y < .14 || s.y > .96) s.vy *= -1;
        let tx = s.x * W, ty = s.y * H, op = 1;
        if (i < 10 && p > i) { tx = 24 + i * ((W - 48) / 9); ty = 46; }
        if (i >= 10 && p >= Math.ceil((i - 9) * 10 / 12)) op = 0;
        if (p < 0) op = 0;
        s.cx += (tx - s.cx) * .08; s.cy += (ty - s.cy) * .08; d.style.transform = `translate(${s.cx - 6}px, ${s.cy - 6}px)`; d.style.opacity = String(op); });
      raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, []);
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setV({ ...v, [k]: e.target.value });
  const submit = (e: React.FormEvent) => { e.preventDefault(); if (!priv) return; setSent(true);
    const body = Object.entries({ ...v, services: svc.join(", "), timing }).map(([k, x]) => `${k}: ${x}`).join("\n");
    window.location.href = `mailto:info@struckvision.com?subject=${encodeURIComponent("New project — " + v.name)}&body=${encodeURIComponent(body)}`; };
  const row = (k: string, el: React.ReactNode) => <div className="cf-row"><span className="cf-k">{k}</span><div className="cf-f">{el}</div></div>;
  return (<div className="cf-wrap">
    <form className="cf" onSubmit={submit}>
      <div className="mono mute">{sent ? (lang === "it" ? "INVIO…" : "SENDING…") : f.Kicker}</div>
      <div className="cf-top">{[f["L N°"], f["L NOME E COGNOME"], f["L SERVIZIO"], f["L DATA"]].map((k: string) => <span key={k} className="chip">{k}</span>)}</div>
      <div className={`cf-band ${sent ? "sent" : ""}`}>
        <span className="mono">NEW</span>
        {sent ? <span className="mono" style={{ gridColumn: "2 / 4" }}>{SENT[lang]}</span> : <><input value={v.name} onChange={set("name")} placeholder={f["Valore NOME"]} required /><input value={v.service} onChange={set("service")} placeholder={f["Valore SERVIZIO"]} /></>}
        <span className="mono">{date}</span>
      </div>
      <div className="mono mute" style={{ margin: "24px 0 8px" }}>{f["L dettagli"]}</div>
      {row(f["K AZIENDA"], <input value={v.company} onChange={set("company")} placeholder={f["Valore AZIENDA"]} />)}
      {row(f["K EMAIL"], <input type="email" value={v.email} onChange={set("email")} placeholder={f["Valore EMAIL"]} required />)}
      {row(f["K TELEFONO"], <input value={v.phone} onChange={set("phone")} placeholder={f["Valore TELEFONO"]} />)}
      {row(f["K SITO / IG"], <input value={v.site} onChange={set("site")} placeholder={f["Valore SITO / IG"]} />)}
      {row(f["K SERVIZI"], <div className="cf-opts">{services.map((s) => { const on = svc.includes(s.title); return <button type="button" key={s.slug} className={`opt ${on ? "sel" : ""}`} onClick={() => setSvc(on ? svc.filter((x) => x !== s.title) : [...svc, s.title])}>[{on ? "■" : " "}] {s.title.toUpperCase()}</button>; })}</div>)}
      {row(f["K TEMPI"], <div className="cf-opts">{(f.timing as string[]).map((x) => <button type="button" key={x} className={`opt ${timing === x ? "sel" : ""}`} onClick={() => setTiming(x)}>[{timing === x ? "■" : " "}] {x}</button>)}</div>)}
      {row(f["K MESSAGGIO"], <textarea rows={7} value={v.msg} onChange={set("msg")} placeholder={f["Valore MESSAGGIO"]} />)}
      {row(f["K PRIVACY"], <div><button type="button" className={`opt ${priv ? "sel" : ""}`} onClick={() => setPriv(!priv)}>[{priv ? "■" : " "}] {f.privacyTxt}</button></div>)}
      {row("", <div style={{ display: "flex", gap: 24, alignItems: "center" }}><button className={`send ${priv ? "" : "off"}`}>{sent ? (lang === "it" ? "INVIATO ✓" : "SENT ✓") : f.send}</button><a className="mono mute" href="mailto:info@struckvision.com">{f.Alt}</a></div>)}
    </form>
    <div className="cf-panel" ref={panel}><span className="mono mute cf-count">{sent ? 10 : done} / 10</span>
      {Array.from({ length: 22 }).map((_, i) => <span key={i} className="fd" style={{ width: i < 10 ? 12 : 8 + (i % 4) * 2, height: i < 10 ? 12 : 8 + (i % 4) * 2 }} />)}
    </div>
  </div>);
}

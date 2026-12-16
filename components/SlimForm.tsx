"use client";
import { useState } from "react";
import type { Lang } from "@/lib/i18n";
// "Form contatto" della pagina servizio (Figma), invio via e-mail
export default function SlimForm({ lang, service }: { lang: Lang; service: string }) {
  const it = lang === "it"; const [ok, setOk] = useState(false); const [sent, setSent] = useState(false);
  const [v, setV] = useState({ name: "", email: "", msg: "" });
  const send = () => { if (!ok) return; window.location.href = `mailto:info@struckvision.com?subject=${encodeURIComponent(service)}&body=${encodeURIComponent(v.msg + "\n\n" + v.name + " — " + v.email)}`; setSent(true); };
  return (<div className="abs" style={{ left: 0, width: 1440, height: 190 }}>
    <div className="abs m10 g9" style={{ left: 24, top: 0 }}>{it ? `CONTATTO — PARLIAMO DI ${service.toUpperCase()}` : `CONTACT — LET'S TALK ABOUT ${service.toUpperCase()}`}</div>
    <div className="chip" style={{ left: 24, top: 22, width: 70, height: 16 }} /><div className="abs m10" style={{ left: 28, top: 25 }}>{it ? "NOME" : "NAME"}</div>
    <div className="chip" style={{ left: 114, top: 22, width: 140, height: 16 }} /><div className="abs m10" style={{ left: 118, top: 25 }}>EMAIL</div>
    <div className="chip" style={{ left: 584, top: 22, width: 100, height: 16 }} /><div className="abs m10" style={{ left: 588, top: 25 }}>{it ? "SERVIZIO" : "SERVICE"}</div>
    <div className="abs" style={{ left: 24, top: 44, width: 1076, height: 16, background: "var(--g2)" }} />
    <div className="fld" style={{ left: 24, top: 44, width: 80, height: 16 }}><input style={{ padding: "2px 4px" }} placeholder={it ? "NOME" : "NAME"} value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} /></div>
    <div className="fld" style={{ left: 114, top: 44, width: 440, height: 16 }}><input style={{ padding: "2px 4px" }} type="email" placeholder="NAME@COMPANY.COM" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} /></div>
    <div className="abs m10" style={{ left: 588, top: 47 }}>{service.toUpperCase()}</div>
    <div className="chip" style={{ left: 24, top: 74, width: 84, height: 16 }} /><div className="abs m10" style={{ left: 28, top: 77 }}>{it ? "MESSAGGIO" : "MESSAGE"}</div>
    <div className="fld" style={{ left: 114, top: 74, width: 560, height: 48 }}><textarea style={{ padding: "3px 4px" }} placeholder={it ? "RACCONTACI IL PROGETTO" : "TELL US ABOUT THE PROJECT"} value={v.msg} onChange={(e) => setV({ ...v, msg: e.target.value })} /></div>
    <button className={`opt m10 ${ok ? "sel" : ""}`} style={{ left: 114, top: 132, height: 19, padding: "3px 4px" }} onClick={() => setOk(!ok)}>[{ok ? "■" : " "}] {it ? "ACCETTO IL TRATTAMENTO DEI DATI" : "I ACCEPT THE PRIVACY POLICY"}</button>
    <button className="abs m10" style={{ left: 114, top: 162, height: 23, padding: "5px 10px", background: ok ? "#000" : "var(--ln)", color: "#fff" }} onClick={send}>{sent ? (it ? "INVIATO ✓" : "SENT ✓") : it ? "INVIA →" : "SEND →"}</button>
  </div>);
}

"use client";
import { useState } from "react";
import type { Lang } from "@/lib/i18n";
import { svcForm } from "@/lib/content";
export default function SlimForm({ lang, service }: { lang: Lang; service: string }) {
  const f = svcForm[lang]; const [sent, setSent] = useState(false); const [ok, setOk] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); const d = new FormData(e.currentTarget);
    const body = `${d.get("msg")}\n\n${d.get("name")} — ${d.get("email")}`;
    window.location.href = `mailto:info@struckvision.com?subject=${encodeURIComponent(service)}&body=${encodeURIComponent(body)}`; setSent(true); };
  return (<form className="slim" onSubmit={submit}>
    <div className="mono mute" style={{ marginBottom: 16 }}>{lang === "it" ? `CONTATTO — PARLIAMO DI ${service.toUpperCase()}` : `CONTACT — LET'S TALK ABOUT ${service.toUpperCase()}`}</div>
    <div className="slim-grid">
      <label><span className="chip">{f.name}</span><input name="name" required placeholder={f.phName} /></label>
      <label><span className="chip">{f.email}</span><input name="email" type="email" required placeholder={f.phEmail} /></label>
      <label><span className="chip">{f.service}</span><input value={service.toUpperCase()} readOnly /></label>
    </div>
    <label className="full"><span className="chip">{f.msg}</span><textarea name="msg" rows={4} placeholder={f.phMsg} /></label>
    <div className="slim-foot">
      <button type="button" className={`opt ${ok ? "sel" : ""}`} onClick={() => setOk(!ok)}>[{ok ? "■" : " "}] {f.privacy}</button>
      <button className={`send ${ok ? "" : "off"}`} disabled={!ok}>{sent ? (lang === "it" ? "INVIATO ✓" : "SENT ✓") : f.send}</button>
    </div>
  </form>);
}

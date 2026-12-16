"use client";
import { useEffect, useState } from "react";
export default function Clock() {
  const [t, setT] = useState("");
  useEffect(() => { const f = () => setT(new Date().toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Rome" })); f(); const i = setInterval(f, 10000); return () => clearInterval(i); }, []);
  return <div className="abs" style={{ left: 1349, top: 376, display: "flex", gap: 8 }}><span style={{ width: 7, height: 7, borderRadius: 4, background: "var(--acc)", marginTop: 3 }} /><span className="m10">IT {t}</span></div>;
}

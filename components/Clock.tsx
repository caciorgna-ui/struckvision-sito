"use client";
import { useEffect, useState } from "react";
export default function Clock() {
  const [t, setT] = useState("");
  useEffect(() => { const f = () => setT(new Date().toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Rome" })); f(); const i = setInterval(f, 10000); return () => clearInterval(i); }, []);
  return <span><span style={{ display: "inline-block", width: 6, height: 6, borderRadius: 3, background: "var(--accent)", marginRight: 8 }} />IT {t}</span>;
}

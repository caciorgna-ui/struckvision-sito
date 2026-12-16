export default function Marquee() {
  const s = Array(14).fill("Some people like it, others feel struck!   •   ").join("");
  return <div className="marquee t14"><div style={{ whiteSpace: "pre" }}>{s}{s}</div></div>;
}

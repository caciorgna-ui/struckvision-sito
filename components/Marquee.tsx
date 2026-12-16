export default function Marquee() {
  const s = Array(12).fill("Some people like it, others feel struck!   •   ").join("");
  return <div className="marquee"><div>{s}{s}</div></div>;
}

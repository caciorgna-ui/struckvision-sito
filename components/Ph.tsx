import VMedia from "./VMedia";
// Blocchi per la vista smartphone (pagina larga 720 px = metà desktop): stessi elementi del desktop, impilati.
export const W = 672; // larghezza utile (720 - 2 × 24)
// le foto sono un offset della linea: iniziano 4 px dopo la stanghetta e finiscono 4 px prima della successiva
export const FW = W - 8;
// Linea grigia con stanghette, come sul desktop; il contenuto inizia 26 px sotto la linea
export function Rule({ ticks = [0], h, children, mb = 8 }: { ticks?: number[]; h: number; children?: React.ReactNode; mb?: number }) {
  return (<div style={{ position: "relative", marginLeft: 24, width: W, height: h, marginBottom: mb }}>
    <div className="rule" style={{ left: 0, top: 0, width: W }} />{ticks.map((x) => <div key={x} className="tick" style={{ left: x, top: 0 }} />)}
    {children}</div>);
}
// Foto (bianco e nero → colore) con numero sopra, posizioni come nel desktop: numero a 6 px dalla linea, foto a 26 px
export function Cell({ n, x = 0, y = 0, w, h, src, v }: { n?: string; x?: number; y?: number; w: number; h: number; src?: string | null; v?: string }) {
  return (<>{n && <div className="abs t13m" style={{ left: x + 4, top: 6 + y }}>{n}</div>}
    <div className="cell" style={{ left: x + 4, top: 26 + y, width: w, height: h }}>{v ? <VMedia src={v} /> : src && <div className="img" style={{ backgroundImage: `url(${src})` }} />}</div></>);
}

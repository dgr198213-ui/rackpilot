import type { CSSProperties } from "react";

type DrawingBay = { id: string; name: string; clearWidthMm: number | null };
type DrawingRow = { id: string; name: string; bays: DrawingBay[] };
type DrawingLevel = { id: string; elevationMm: number | null; beamLengthMm: number | null; pallets: number | null };
export type APRDrawingRack = {
  rows: DrawingRow[];
  levels: DrawingLevel[];
  overallHeightMm: number | null;
  frameDepthMm: number | null;
};

const numberEs = (value: number) => new Intl.NumberFormat("es-ES", { maximumFractionDigits: 0 }).format(value);
const xml = (value: string) => value.replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[char] ?? char);
const validPositive = (value: number | null): value is number => value !== null && Number.isFinite(value) && value > 0;

function bayWidths(bays: DrawingBay[], available: number) {
  const values = bays.map(bay => validPositive(bay.clearWidthMm) ? bay.clearWidthMm : null);
  const complete = values.every((value): value is number => value !== null);
  const total = complete ? values.reduce((sum, value) => sum + value, 0) : bays.length;
  return { complete, widths: values.map(value => available * (complete ? (value as number) / total : 1 / bays.length)) };
}

function makePlan(rack: APRDrawingRack) {
  const width = 1000;
  const left = 205;
  const usable = 750;
  const rowHeight = 62;
  const height = Math.max(130, 58 + rack.rows.length * rowHeight);
  const rows = rack.rows.map((row, index) => {
    const y = 42 + index * rowHeight;
    const layout = bayWidths(row.bays, usable);
    let x = left;
    const cells = row.bays.map((bay, bayIndex) => {
      const w = layout.widths[bayIndex];
      const result = `<rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="34" rx="2" fill="#e9f0ed" stroke="#31594e" stroke-width="1.5"/><text x="${(x + w / 2).toFixed(1)}" y="${y + 14}" text-anchor="middle" class="bay">${xml(bay.name || `Bahía ${bayIndex + 1}`)}</text><text x="${(x + w / 2).toFixed(1)}" y="${y + 27}" text-anchor="middle" class="dim">${validPositive(bay.clearWidthMm) ? `${numberEs(bay.clearWidthMm)} mm` : "Luz pendiente"}</text>`;
      x += w;
      return result;
    }).join("");
    return `<text x="12" y="${y + 21}" class="rowname">${xml(row.name || `Alineación ${index + 1}`)}</text>${cells}<text x="${left}" y="${y + 49}" class="note">${layout.complete ? "Anchos relativos según luces libres declaradas" : "Esquema no proporcional: faltan una o más luces libres"}</text>`;
  }).join("");
  return `<svg width="100%" style="display:block;min-width:620px;height:auto" viewBox="0 0 ${width} ${height}" role="img" aria-label="Vista en planta esquemática de las alineaciones y bahías APR" xmlns="http://www.w3.org/2000/svg"><style>text{font-family:Arial,sans-serif;fill:#253a33}.rowname{font-size:13px;font-weight:700}.bay{font-size:11px;font-weight:700}.dim,.note{font-size:10px;fill:#53665e}.note{font-size:9px}</style>${rows}</svg>`;
}

function makeElevations(rack: APRDrawingRack) {
  return rack.rows.map((row, rowIndex) => {
    const width = 1000;
    const left = 205;
    const usable = 750;
    const top = 28;
    const base = 390;
    const layout = bayWidths(row.bays, usable);
    const levelValues = rack.levels.map(level => level.elevationMm);
    const levelsComplete = levelValues.every((value): value is number => validPositive(value));
    const maxLevel = levelsComplete ? Math.max(...levelValues) : 0;
    const heightKnown = validPositive(rack.overallHeightMm) && levelsComplete && rack.overallHeightMm > maxLevel;
    const drawingHeight = base - top;
    const scaleHeight = heightKnown ? rack.overallHeightMm as number : 1;
    const frameTop = heightKnown ? base - drawingHeight : top + 36;
    const frameBottom = base;
    let x = left;
    const bayGuides = row.bays.map((bay, index) => {
      const w = layout.widths[index];
      const center = x + w / 2;
      const label = `<text x="${center.toFixed(1)}" y="414" text-anchor="middle" class="dim">${xml(bay.name || `Bahía ${index + 1}`)}</text>`;
      const line = `<line x1="${x.toFixed(1)}" y1="${frameTop}" x2="${x.toFixed(1)}" y2="${frameBottom}" class="upright"/>`;
      x += w;
      return line + label;
    }).join("");
    const levelLines = rack.levels.map((level, index) => {
      const y = heightKnown ? base - ((level.elevationMm as number) / scaleHeight) * drawingHeight : base - ((index + 1) / (rack.levels.length + 1)) * drawingHeight;
      return `<line x1="${left}" y1="${y.toFixed(1)}" x2="${left + usable}" y2="${y.toFixed(1)}" class="beam"/><text x="${left + usable + 8}" y="${(y + 4).toFixed(1)}" class="dim">${level.elevationMm !== null ? `N${index + 1} · ${numberEs(level.elevationMm)} mm` : `Nivel ${index + 1} · cota pendiente`}</text>`;
    }).join("");
    const rightPost = left + usable;
    const depthNote = validPositive(rack.frameDepthMm) ? `Fondo de bastidor declarado: ${numberEs(rack.frameDepthMm)} mm` : "Fondo de bastidor pendiente";
    const scaleNote = heightKnown ? `Escala vertical basada en altura total declarada (${numberEs(rack.overallHeightMm as number)} mm) y cotas de nivel` : "Alzado esquemático: falta altura total o cotas completas para establecer escala vertical";
    return `<div class="apr-drawing-row"><b>${xml(row.name || `Alineación ${rowIndex + 1}`)}</b><svg width="100%" style="display:block;min-width:620px;height:auto" viewBox="0 0 ${width} 440" role="img" aria-label="Alzado esquemático de ${xml(row.name)}" xmlns="http://www.w3.org/2000/svg"><style>text{font-family:Arial,sans-serif;fill:#253a33}.upright{stroke:#31594e;stroke-width:5}.beam{stroke:#8b5a2b;stroke-width:5}.dim{font-size:10px;fill:#53665e}.base{stroke:#66766f;stroke-width:1.5;stroke-dasharray:5 4}</style><line x1="${left - 12}" y1="${base}" x2="${rightPost + 12}" y2="${base}" class="base"/><line x1="${left}" y1="${frameTop}" x2="${left}" y2="${frameBottom}" class="upright"/><line x1="${rightPost}" y1="${frameTop}" x2="${rightPost}" y2="${frameBottom}" class="upright"/>${bayGuides}${levelLines}<text x="${left}" y="432" class="dim">${xml(depthNote)} · ${xml(scaleNote)}</text></svg></div>`;
  }).join("");
}

export function buildAPRPrintDrawings(rack: APRDrawingRack) {
  return `<section class="apr-print-drawings"><h2>Representación geométrica preliminar</h2><h3>Planta · alineaciones y bahías</h3>${makePlan(rack)}<p>Las alineaciones se muestran por separado: no se dispone de coordenadas relativas, pasillos ni separaciones entre filas. Las anchuras solo son proporcionales cuando todas las luces de la alineación están definidas.</p><h3>Alzado frontal · por alineación</h3>${makeElevations(rack)}<p>Las líneas de larguero representan únicamente cotas de nivel declaradas. No definen perfiles, uniones, arriostramientos, placas base, anclajes ni detalles de montaje.</p><p><b>Alcance:</b> esquema geométrico para oferta y revisión. No es plano de fabricación, plano de montaje ni cálculo estructural. Las dimensiones y posiciones deben contrastarse con el plano de implantación y la documentación exacta del fabricante.</p></section>`;
}

export default function APRDrawings({ rack }: { rack: APRDrawingRack }) {
  const card: CSSProperties = { border: "1px solid #dce5df", borderRadius: 10, padding: 14, marginTop: 12, background: "#fff", overflowX: "auto" };
  const svgStyle: CSSProperties = { display: "block", width: "100%", minWidth: 620, height: "auto" };
  return <section className="apr-geometry" aria-label="Representación geométrica preliminar">
    <h3>Vistas geométricas APR</h3>
    <div style={card}><h4 style={{ margin: "0 0 8px" }}>Planta · alineaciones y bahías</h4><div style={svgStyle as CSSProperties} dangerouslySetInnerHTML={{ __html: makePlan(rack) }}/></div>
    <div style={card}><h4 style={{ margin: "0 0 8px" }}>Alzado frontal · por alineación</h4>{rack.rows.map(row => <div key={row.id} style={{ borderTop: "1px solid #e6ece8", paddingTop: 8, marginTop: 8 }}><b>{row.name}</b><div style={svgStyle as CSSProperties} dangerouslySetInnerHTML={{ __html: makeElevations({ ...rack, rows: [row] }) }}/></div>)}</div>
    <p style={{ fontSize: 12, color: "#596b63", lineHeight: 1.5 }}>Representación preliminar. Las alineaciones se muestran por separado porque no se han definido sus posiciones relativas ni los pasillos. Las anchuras solo son proporcionales cuando todas las luces de una alineación están informadas; el alzado solo usa escala vertical cuando existen altura total y cotas completas. No representa perfiles, uniones, arriostramientos, placas base ni anclajes.</p>
  </section>;
}

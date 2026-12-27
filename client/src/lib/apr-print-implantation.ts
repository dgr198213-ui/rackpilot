type Point = [number, number];
type Rect = { id: string; name: string; xMm: number | null; yMm: number | null; widthMm: number | null; depthMm: number | null; angleDeg?: number | null };
type RackRow = { id: string; name: string; placement: { xMm: number | null; yMm: number | null; angleDeg: number | null }; footprintLengthMm: number | null; footprintDepthMm: number | null };
type MobileEnvelope = Rect & { kind: "load_unit" | "handling_equipment"; source: string; manufacturer: string; model: string; documentRevision: string; documentLocation: string; operatingAisleMm: number | null };
type OperationalZone = Rect & { kind: "vehicle_aisle" | "pedestrian" | "loading" | "restricted"; source: string; requiredClearWidthMm: number | null };
type PrintProject = {
  warehouse: { internalWidthMm: number | null; internalLengthMm: number | null };
  siteObstacles: Rect[];
  mobileEnvelopes: MobileEnvelope[];
  operationalZones: OperationalZone[];
  rackConfigurations: Array<{ rows: RackRow[] }>;
};

const escapeHtml = (value: unknown) => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char] ?? char);
const fmt = (value: number | null, unit = "mm") => value === null ? "Pendiente" : `${new Intl.NumberFormat("es-ES").format(value)} ${unit}`;
const corners = (x: number, y: number, width: number, depth: number, angle: number): Point[] => {
  const radians = angle * Math.PI / 180;
  const cosine = Math.cos(radians), sine = Math.sin(radians);
  return [[0, 0], [width, 0], [width, depth], [0, depth]].map(([px, py]) => [
    x + px * cosine - py * sine, y + px * sine + py * cosine
  ] as Point);
};
const completeRect = (item: Rect & { angleDeg?: number | null }): item is Rect & { xMm: number; yMm: number; widthMm: number; depthMm: number; angleDeg?: number } =>
  item.xMm !== null && item.yMm !== null && item.widthMm !== null && item.widthMm > 0 &&
  item.depthMm !== null && item.depthMm > 0 && (item.angleDeg === undefined || item.angleDeg !== null);

export function buildAPRPrintImplantation(project: PrintProject): string {
  const width = project.warehouse.internalWidthMm;
  const length = project.warehouse.internalLengthMm;
  const rows = project.rackConfigurations[0]?.rows ?? [];
  const obstacles = project.siteObstacles ?? [];
  const envelopes = project.mobileEnvelopes ?? [];
  const zones = project.operationalZones ?? [];
  const drawable = width !== null && length !== null && Number.isFinite(width) && Number.isFinite(length) && width > 0 && length > 0;
  let plan = '<p class="muted">Plano no disponible a escala: faltan dimensiones interiores positivas de anchura y longitud de nave.</p>';
  if (drawable) {
    const viewWidth = 900, viewHeight = 560, margin = 24;
    const scale = Math.min((viewWidth - margin * 2) / width, (viewHeight - margin * 2) / length);
    const drawnWidth = width * scale, drawnHeight = length * scale;
    const left = (viewWidth - drawnWidth) / 2, bottom = viewHeight - ((viewHeight - drawnHeight) / 2);
    const polygon = (points: Point[], fill: string, stroke: string, label: string, dashed = false) => {
      const coords = points.map(([x, y]) => `${(left + x * scale).toFixed(2)},${(bottom - y * scale).toFixed(2)}`).join(" ");
      return `<polygon points="${coords}" fill="${fill}" stroke="${stroke}" stroke-width="2"${dashed ? ' stroke-dasharray="7 5"' : ""}><title>${escapeHtml(label)}</title></polygon>`;
    };
    const rectPolygon = (item: Rect & { angleDeg?: number | null }, fill: string, stroke: string, label: string, dashed = false) =>
      completeRect(item) ? polygon(corners(item.xMm, item.yMm, item.widthMm, item.depthMm, item.angleDeg ?? 0), fill, stroke, label, dashed) : "";
    const rackShapes = rows.map(row => {
      const p = row.placement;
      if (p.xMm === null || p.yMm === null || p.angleDeg === null || row.footprintLengthMm === null || row.footprintDepthMm === null || ![p.xMm, p.yMm, p.angleDeg, row.footprintLengthMm, row.footprintDepthMm].every(Number.isFinite) || row.footprintLengthMm <= 0 || row.footprintDepthMm <= 0) return "";
      return polygon(corners(p.xMm, p.yMm, row.footprintLengthMm, row.footprintDepthMm, p.angleDeg), "#c6d9d0", "#31594e", row.name);
    }).join("");
    const obstacleShapes = obstacles.map(item => rectPolygon(item, "#e9b7a5", "#9b4c35", item.name)).join("");
    const zoneColors: Record<OperationalZone["kind"], [string, string]> = {
      vehicle_aisle: ["#dce8f4", "#526d8c"], pedestrian: ["#e7e2f2", "#75658e"],
      loading: ["#e6e9d8", "#737d50"], restricted: ["#f1dada", "#9a5555"]
    };
    const zoneShapes = zones.map(item => rectPolygon(item, zoneColors[item.kind][0], zoneColors[item.kind][1], item.name, true)).join("");
    const mobileShapes = envelopes.map(item => rectPolygon(item,
      item.kind === "load_unit" ? "#ead8a8" : "#b9c9e8",
      item.kind === "load_unit" ? "#94742e" : "#405b8a", item.name)).join("");
    plan = `<svg viewBox="0 0 ${viewWidth} ${viewHeight}" role="img" aria-label="Plano general de implantación APR" style="width:100%;height:auto;border:1px solid #dfe4df;background:#fbfcfa"><rect x="${left}" y="${viewHeight - (bottom - drawnHeight)}" width="${drawnWidth}" height="${drawnHeight}" fill="none" stroke="#263f37" stroke-width="3"/>${obstacleShapes}${zoneShapes}${mobileShapes}${rackShapes}</svg>
      <p class="muted">Escala relativa uniforme a las dimensiones interiores declaradas. Origen (0,0) en esquina interior inferior izquierda; X = anchura, Y = longitud; giro positivo antihorario. El plano solo representa geometrías completas introducidas explícitamente.</p>
      <p class="legend"><b>Leyenda:</b> alineaciones APR · obstáculos · zonas operativas (contorno discontinuo) · unidades de carga y equipos estáticos.</p>`;
  }
  const obstacleRows = obstacles.length ? obstacles.map(o => `<tr><td>${escapeHtml(o.name)}</td><td>${fmt(o.xMm)}</td><td>${fmt(o.yMm)}</td><td>${fmt(o.widthMm)}</td><td>${fmt(o.depthMm)}</td><td>0° (ejes de nave)</td></tr>`).join("") : '<tr><td colspan="6">No se han registrado obstáculos.</td></tr>';
  const envelopeRows = envelopes.length ? envelopes.map(o => `<tr><td>${o.kind === "load_unit" ? "Unidad de carga" : "Equipo de manutención"}</td><td>${escapeHtml(o.name)}</td><td>${fmt(o.xMm)}</td><td>${fmt(o.yMm)}</td><td>${fmt(o.widthMm)}</td><td>${fmt(o.depthMm)}</td><td>${fmt(o.angleDeg ?? null, "°")}</td><td>${escapeHtml(o.source || "Pendiente")}</td><td>${escapeHtml(o.manufacturer || "—")}</td><td>${escapeHtml(o.model || "—")}</td><td>${fmt(o.operatingAisleMm)}</td><td>${escapeHtml(o.documentRevision || "Pendiente")}</td><td>${escapeHtml(o.documentLocation || "Pendiente")}</td></tr>`).join("") : '<tr><td colspan="13">No se han registrado unidades de carga ni equipos situados.</td></tr>';
  const zoneRows = zones.length ? zones.map(z => `<tr><td>${({ vehicle_aisle: "Pasillo de carretillas", pedestrian: "Paso peatonal", loading: "Carga/descarga", restricted: "Zona restringida" })[z.kind]}</td><td>${escapeHtml(z.name)}</td><td>${fmt(z.xMm)}</td><td>${fmt(z.yMm)}</td><td>${fmt(z.widthMm)}</td><td>${fmt(z.depthMm)}</td><td>${fmt(z.angleDeg ?? null, "°")}</td><td>${fmt(z.requiredClearWidthMm)}</td><td>${escapeHtml(z.source || "Pendiente")}</td></tr>`).join("") : '<tr><td colspan="9">No se han registrado zonas operativas.</td></tr>';
  const incomplete = [
    ...rows.filter(r => r.placement.xMm === null || r.placement.yMm === null || r.placement.angleDeg === null || r.footprintLengthMm === null || r.footprintDepthMm === null || ![r.placement.xMm, r.placement.yMm, r.placement.angleDeg, r.footprintLengthMm, r.footprintDepthMm].every(Number.isFinite) || r.footprintLengthMm <= 0 || r.footprintDepthMm <= 0).map(r => `Alineación «${r.name}»: geometría de implantación incompleta; no se representa en el plano.`),
    ...obstacles.filter(o => !completeRect(o)).map(o => `Obstáculo «${o.name}»: geometría incompleta; no se representa en el plano.`),
    ...envelopes.filter(o => !completeRect(o)).map(o => `Objeto «${o.name}»: geometría incompleta; no se representa en el plano.`),
    ...zones.filter(z => !completeRect(z)).map(z => `Zona «${z.name}»: geometría incompleta; no se representa en el plano.`)
  ];
  return `<h2>5. Implantación general y coordinación espacial</h2>
    <div class="notice"><b>Alcance de la representación:</b> plano de prediseño basado exclusivamente en coordenadas y dimensiones introducidas. No representa trayectorias ni envolventes dinámicas, no calcula radios de giro, maniobrabilidad, holguras o distancias de seguridad y no determina cumplimiento normativo.</div>
    ${plan}
    <h3>5.1 Obstáculos y elementos fijos</h3><table><thead><tr><th>Elemento</th><th>X</th><th>Y</th><th>Anchura</th><th>Profundidad</th><th>Orientación</th></tr></thead><tbody>${obstacleRows}</tbody></table>
    <h3>5.2 Unidades de carga y equipos de manutención</h3><table><thead><tr><th>Tipo</th><th>Identificación</th><th>X</th><th>Y</th><th>Anchura</th><th>Profundidad</th><th>Ángulo</th><th>Fuente</th><th>Fabricante</th><th>Modelo</th><th>Pasillo fabricante</th><th>Revisión</th><th>Página / tabla</th></tr></thead><tbody>${envelopeRows}</tbody></table>
    <h3>5.3 Zonas operativas</h3><table><thead><tr><th>Tipo</th><th>Identificación</th><th>X</th><th>Y</th><th>Anchura</th><th>Longitud</th><th>Ángulo</th><th>Requisito de anchura</th><th>Fuente</th></tr></thead><tbody>${zoneRows}</tbody></table>
    ${incomplete.length ? `<h3>5.4 Geometrías pendientes de representación</h3><ul>${incomplete.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>` : ""}
    <p class="muted">Las coordenadas, huellas y requisitos son datos declarados en el proyecto. Las referencias documentales consignadas no han sido verificadas de forma independiente. La ausencia de intersecciones no acredita que una instalación o equipo pueda operar de forma segura.</p>`;
}

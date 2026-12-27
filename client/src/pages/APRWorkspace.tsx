import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Calculator, Download, FileJson, FolderOpen, Plus, Save, ShieldAlert, Trash2 } from "lucide-react";
import { Link } from "wouter";
import { manufacturers } from "./ManufacturerCatalog";
import APRDrawings, { buildAPRPrintDrawings } from "./APRDrawings";
import APRFrameView, { buildAPRPrintFrame } from "./APRFrameView";
import { buildAPRPrintImplantation } from "../lib/apr-print-implantation";

type LoadUnit = { id: string; name: string; widthMm: number | null; depthMm: number | null; heightMm: number | null; massKg: number | null };
type Level = { id: string; elevationMm: number | null; beamLengthMm: number | null; pallets: number | null };
type Bay = { id: string; name: string; clearWidthMm: number | null };
type RackRow = { id: string; name: string; bays: Bay[]; placement: { xMm: number | null; yMm: number | null; angleDeg: number | null }; footprintLengthMm: number | null; footprintDepthMm: number | null };
type TechnicalReference = { id: string; componentCode: string; documentTitle: string; revision: string; location: string; url: string; status: "pending" | "identified" | "verified" };
type ProjectComponent = { id: string; category: "frame_upright" | "frame_bracing" | "beam" | "connector" | "base_plate" | "anchor" | "protector" | "accessory" | "other"; code: string; description: string; manufacturerModel: string; quantity: number | null; unit: "ud" | "m" | "set" | "other"; quantityOrigin: "manual" | "estimated"; location: string; sourceReferenceId: string; notes: string };
type RackConfiguration = { id: string; systemType: "APR"; manufacturerId: string; manufacturer: string; manufacturerSourceUrl: string; family: string; model: string; technicalReferences: TechnicalReference[]; components: ProjectComponent[]; overallHeightMm: number | null; frameDepthMm: number | null; bayCount: number | null; rows: RackRow[]; levels: Level[]; anchorageStatus: "unknown" | "documented" | "pending_review" };
type SiteObstacle = { id: string; name: string; xMm: number | null; yMm: number | null; widthMm: number | null; depthMm: number | null };
type MobileEnvelope = { id: string; name: string; kind: "load_unit" | "handling_equipment"; xMm: number | null; yMm: number | null; widthMm: number | null; depthMm: number | null; angleDeg: number | null; source: string; manufacturer: string; model: string; documentRevision: string; documentLocation: string; operatingAisleMm: number | null };
type OperationalZone = { id: string; name: string; kind: "vehicle_aisle" | "pedestrian" | "loading" | "restricted"; xMm: number | null; yMm: number | null; widthMm: number | null; depthMm: number | null; angleDeg: number | null; source: string; requiredClearWidthMm: number | null };
type Project = {
  schemaVersion: "0.7.0"; app: { name: "RackPilot"; version: string }; exportedAt?: string;
  project: { id: string; name: string; reference: string; client: string; location: string; revision: number; status: "draft" };
  warehouse: { internalWidthMm: number | null; internalLengthMm: number | null; clearHeightMm: number | null };
  siteObstacles: SiteObstacle[];
  mobileEnvelopes: MobileEnvelope[];
  operationalZones: OperationalZone[];
  loadUnits: LoadUnit[];
  operatingConditions: { handlingEquipment: string; aisleRequirementMm: number | null; operationProfile: string };
  rackConfigurations: RackConfiguration[];
  assumptions: string[]; validationIssues: Array<{ code: string; severity: "blocking" | "warning"; message: string }>; checkRuns: never[];
};
const blankProject = (): Project => ({
  schemaVersion: "0.7.0", app: { name: "RackPilot", version: "1.7.0" },
  project: { id: crypto.randomUUID(), name: "Nuevo proyecto APR", reference: "", client: "", location: "", revision: 1, status: "draft" },
  warehouse: { internalWidthMm: null, internalLengthMm: null, clearHeightMm: null }, siteObstacles: [], mobileEnvelopes: [], operationalZones: [],
  loadUnits: [{ id: crypto.randomUUID(), name: "Palet 1", widthMm: null, depthMm: null, heightMm: null, massKg: null }],
  operatingConditions: { handlingEquipment: "", aisleRequirementMm: null, operationProfile: "" },
  rackConfigurations: [{ id: crypto.randomUUID(), systemType: "APR", manufacturerId: "", manufacturer: "", manufacturerSourceUrl: "", family: "", model: "", technicalReferences: [], components: [], overallHeightMm: null, frameDepthMm: null, bayCount: 1, rows: [{ id: crypto.randomUUID(), name: "Alineación 1", bays: [{ id: crypto.randomUUID(), name: "Bahía 1", clearWidthMm: null }], placement: { xMm: null, yMm: null, angleDeg: null }, footprintLengthMm: null, footprintDepthMm: null }], levels: [{ id: crypto.randomUUID(), elevationMm: null, beamLengthMm: null, pallets: null }], anchorageStatus: "unknown" }],
  assumptions: [], validationIssues: [], checkRuns: []
});
const STORAGE_KEY = "rackpilot.apr.project.v1";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function isNullableNumber(value: unknown): boolean {
  return value === null || (typeof value === "number" && Number.isFinite(value) && value >= 0);
}
function isNullableCoordinate(value: unknown): boolean {
  return value === null || (typeof value === "number" && Number.isFinite(value));
}
function isNullablePositiveInteger(value: unknown): boolean {
  return value === null || (typeof value === "number" && Number.isSafeInteger(value) && value > 0);
}
function isText(value: unknown): value is string { return typeof value === "string"; }
function isLoadUnit(value: unknown): value is LoadUnit {
  return isRecord(value) && isText(value.id) && isText(value.name) &&
    isNullableNumber(value.widthMm) && isNullableNumber(value.depthMm) &&
    isNullableNumber(value.heightMm) && isNullableNumber(value.massKg);
}
function isLevel(value: unknown): value is Level {
  return isRecord(value) && isText(value.id) && isNullableNumber(value.elevationMm) &&
    isNullableNumber(value.beamLengthMm) && isNullablePositiveInteger(value.pallets);
}
function isBay(value: unknown): value is Bay {
  return isRecord(value) && isText(value.id) && isText(value.name) && isNullableNumber(value.clearWidthMm);
}
function isRackRow(value: unknown): value is RackRow {
  return isRecord(value) && isText(value.id) && isText(value.name) &&
    Array.isArray(value.bays) && value.bays.length > 0 && value.bays.every(isBay) && isRecord(value.placement) &&
    isNullableCoordinate(value.placement.xMm) && isNullableCoordinate(value.placement.yMm) && isNullableCoordinate(value.placement.angleDeg) &&
    isNullableNumber(value.footprintLengthMm) && isNullableNumber(value.footprintDepthMm);
}
function migrateProjectData(value: unknown): unknown {
  if (!isRecord(value) || !isRecord(value.app) || !Array.isArray(value.rackConfigurations)) return value;
  let migrated: Record<string, unknown> = value;
  if (value.schemaVersion === "0.1.0") {
    const racks = value.rackConfigurations.map((item) => {
      if (!isRecord(item)) return item;
      const count = typeof item.bayCount === "number" && Number.isSafeInteger(item.bayCount) && item.bayCount > 0 ? Math.min(item.bayCount, 100) : 1;
      return { ...item, bayCount: count, rows: [{ id: crypto.randomUUID(), name: "Alineación 1", bays: Array.from({ length: count }, (_, index) => ({ id: crypto.randomUUID(), name: `Bahía ${index + 1}`, clearWidthMm: null })) }] };
    });
    migrated = { ...value, schemaVersion: "0.2.0", app: { ...(value.app as Record<string, unknown>), version: "1.3.0" }, rackConfigurations: racks };
  }
  if (migrated.schemaVersion === "0.2.0") {
    const racks = (migrated.rackConfigurations as unknown[]).map((item) => isRecord(item) ? {
      ...item, manufacturerId: "", manufacturerSourceUrl: "", technicalReferences: []
    } : item);
    migrated = { ...migrated, schemaVersion: "0.3.0", app: { ...(migrated.app as Record<string, unknown>), version: "1.3.0" }, rackConfigurations: racks };
  }
  if (migrated.schemaVersion === "0.3.0") {
    const racks = (migrated.rackConfigurations as unknown[]).map((item) => isRecord(item) ? { ...item, components: [] } : item);
    migrated = { ...migrated, schemaVersion: "0.4.0", app: { ...(migrated.app as Record<string, unknown>), version: "1.4.0" }, rackConfigurations: racks };
  }
  if (migrated.schemaVersion === "0.4.0") {
    const racks = (migrated.rackConfigurations as unknown[]).map((item) => isRecord(item) ? { ...item, rows: Array.isArray(item.rows) ? item.rows.map((row) => isRecord(row) ? { ...row, placement: { xMm: null, yMm: null, angleDeg: null }, footprintLengthMm: null, footprintDepthMm: null } : row) : item.rows } : item);
    migrated = { ...migrated, schemaVersion: "0.5.0", app: { ...(migrated.app as Record<string, unknown>), version: "1.5.0" }, siteObstacles: [], rackConfigurations: racks };
  }
  if (migrated.schemaVersion === "0.5.0") {
    migrated = { ...migrated, schemaVersion: "0.6.0", app: { ...(migrated.app as Record<string, unknown>), version: "1.6.0" }, mobileEnvelopes: [] };
  }
  if (migrated.schemaVersion === "0.6.0") {
    const envelopes = Array.isArray(migrated.mobileEnvelopes) ? migrated.mobileEnvelopes.map((item) => isRecord(item) ? { manufacturer: "", model: "", documentRevision: "", documentLocation: "", operatingAisleMm: null, ...item } : item) : [];
    migrated = { ...migrated, schemaVersion: "0.7.0", app: { ...(migrated.app as Record<string, unknown>), version: "1.7.0" }, mobileEnvelopes: envelopes, operationalZones: [] };
  }
  return migrated;
}
function isTechnicalReference(value: unknown): value is TechnicalReference {
  return isRecord(value) && isText(value.id) && isText(value.componentCode) &&
    isText(value.documentTitle) && isText(value.revision) && isText(value.location) &&
    isText(value.url) && ["pending", "identified", "verified"].includes(String(value.status));
}
function isProjectComponent(value: unknown): value is ProjectComponent {
  return isRecord(value) && isText(value.id) && ["frame_upright", "frame_bracing", "beam", "connector", "base_plate", "anchor", "protector", "accessory", "other"].includes(String(value.category)) && isText(value.code) && isText(value.description) && isText(value.manufacturerModel) && (value.quantity === null || (typeof value.quantity === "number" && Number.isFinite(value.quantity) && value.quantity > 0)) && ["ud", "m", "set", "other"].includes(String(value.unit)) && ["manual", "estimated"].includes(String(value.quantityOrigin)) && isText(value.location) && isText(value.sourceReferenceId) && isText(value.notes);
}
function isProjectData(value: unknown): value is Project {
  if (!isRecord(value) || value.schemaVersion !== "0.7.0" || !isRecord(value.app) ||
      value.app.name !== "RackPilot" || !isText(value.app.version) ||
      !isRecord(value.project) || !isText(value.project.id) || !isText(value.project.name) ||
      !isText(value.project.reference) || !isText(value.project.client) ||
      !isText(value.project.location) || typeof value.project.revision !== "number" || !Number.isInteger(value.project.revision) || value.project.revision < 1 ||
      value.project.status !== "draft" || !isRecord(value.warehouse) ||
      !isNullableNumber(value.warehouse.internalWidthMm) ||
      !isNullableNumber(value.warehouse.internalLengthMm) ||
      !isNullableNumber(value.warehouse.clearHeightMm) ||
      !Array.isArray(value.siteObstacles) || !value.siteObstacles.every((obstacle) => isRecord(obstacle) && isText(obstacle.id) && isText(obstacle.name) && isNullableCoordinate(obstacle.xMm) && isNullableCoordinate(obstacle.yMm) && isNullableNumber(obstacle.widthMm) && isNullableNumber(obstacle.depthMm)) ||
       !Array.isArray(value.mobileEnvelopes) || !value.mobileEnvelopes.every((item) => isRecord(item) && isText(item.id) && isText(item.name) && ["load_unit", "handling_equipment"].includes(String(item.kind)) && isNullableCoordinate(item.xMm) && isNullableCoordinate(item.yMm) && isNullableNumber(item.widthMm) && isNullableNumber(item.depthMm) && isNullableCoordinate(item.angleDeg) && isText(item.source) && isText(item.manufacturer) && isText(item.model) && isText(item.documentRevision) && isText(item.documentLocation) && isNullableNumber(item.operatingAisleMm)) ||
      !Array.isArray(value.operationalZones) || !value.operationalZones.every((zone) => isRecord(zone) && isText(zone.id) && isText(zone.name) && ["vehicle_aisle", "pedestrian", "loading", "restricted"].includes(String(zone.kind)) && isNullableCoordinate(zone.xMm) && isNullableCoordinate(zone.yMm) && isNullableNumber(zone.widthMm) && isNullableNumber(zone.depthMm) && isNullableCoordinate(zone.angleDeg) && isText(zone.source) && isNullableNumber(zone.requiredClearWidthMm)) ||
      !Array.isArray(value.loadUnits) || value.loadUnits.length < 1 || !value.loadUnits.every(isLoadUnit) ||
      !isRecord(value.operatingConditions) ||
      !isText(value.operatingConditions.handlingEquipment) ||
      !isNullableNumber(value.operatingConditions.aisleRequirementMm) ||
      !isText(value.operatingConditions.operationProfile) ||
      !Array.isArray(value.rackConfigurations) || value.rackConfigurations.length < 1 ||
      !value.rackConfigurations.every((rack) => isRecord(rack) &&
        isText(rack.id) && rack.systemType === "APR" &&
        isText(rack.manufacturerId) && isText(rack.manufacturer) && isText(rack.manufacturerSourceUrl) && isText(rack.family) && isText(rack.model) && Array.isArray(rack.technicalReferences) && rack.technicalReferences.every(isTechnicalReference) && Array.isArray(rack.components) && rack.components.every(isProjectComponent) &&
        isNullableNumber(rack.overallHeightMm) && isNullableNumber(rack.frameDepthMm) &&
        isNullablePositiveInteger(rack.bayCount) && Array.isArray(rack.rows) && rack.rows.length > 0 && rack.rows.every(isRackRow) && Array.isArray(rack.levels) &&
        rack.levels.length > 0 && rack.levels.every(isLevel) &&
        ["unknown", "documented", "pending_review"].includes(String(rack.anchorageStatus))) ||
      !Array.isArray(value.assumptions) || !value.assumptions.every(isText) ||
      !Array.isArray(value.validationIssues) ||
      !value.validationIssues.every((issue) => isRecord(issue) && isText(issue.code) &&
        ["blocking", "warning"].includes(String(issue.severity)) && isText(issue.message)) ||
      !Array.isArray(value.checkRuns) || value.checkRuns.length !== 0) return false;
  return true;
}
function loadSavedProject(): Project {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return blankProject();
    const parsed: unknown = migrateProjectData(JSON.parse(raw));
    if (isProjectData(parsed)) return parsed;
    try { localStorage.setItem(`${STORAGE_KEY}.recovery`, raw); } catch { /* Recovery is best-effort. */ }
    return blankProject();
  } catch {
    if (raw) {
      try { localStorage.setItem(`${STORAGE_KEY}.recovery`, raw); } catch { /* Recovery is best-effort. */ }
    }
    return blankProject();
  }
}
function numeric(value: string): number | null { if (!value.trim()) return null; const n = Number(value); return Number.isFinite(n) ? n : null; }
function NumberField({ label, unit, value, onChange }: { label: string; unit: string; value: number | null; onChange: (v: number | null) => void }) {
  return <label className="apr-field"><span>{label}</span><div><input type="number" min="0" step="any" value={value ?? ""} onChange={e => onChange(numeric(e.target.value))} placeholder="Sin definir"/><small>{unit}</small></div></label>;
}
export default function APRWorkspace() {
  const [project, setProject] = useState<Project>(loadSavedProject);
  const [savedAt, setSavedAt] = useState<string>("");
  const [saveError, setSaveError] = useState<string>("");
  const fileRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
      setSavedAt(new Date().toLocaleTimeString());
      setSaveError("");
    } catch {
      setSaveError("No se pudo guardar en este navegador. Exporte una copia JSON.");
    }
  }, [project]);
  const issues = useMemo(() => {
    const out: string[] = [];
    if (!project.project.name.trim()) out.push("El proyecto necesita un nombre.");
    for (const [label, value] of Object.entries(project.warehouse)) if (value !== null && value <= 0) out.push(`La dimensión de almacén ${label} debe ser mayor que cero.`);
    const rack = project.rackConfigurations[0];
    if (rack && (!rack.manufacturer.trim() || !rack.family.trim() || !rack.model.trim())) out.push("Identificación de fabricante, familia y modelo APR incompleta.");
    if (rack?.components.some(component => component.quantity === null)) out.push("Hay componentes del despiece con cantidad pendiente.");
    if (rack?.components.some(component => !component.description.trim())) out.push("Hay componentes del despiece sin descripción.");
    if (rack?.components.some(component => component.quantityOrigin === "estimated" && !component.notes.trim())) out.push("Las cantidades marcadas como estimadas requieren una nota de criterio.");
    if (rack?.components.some(component => component.sourceReferenceId && !rack.technicalReferences.some(ref => ref.id === component.sourceReferenceId))) out.push("Hay componentes con una referencia documental inexistente.");
    if (rack && (rack.overallHeightMm === null || rack.frameDepthMm === null || rack.bayCount === null)) out.push("Geometría principal del rack APR incompleta.");
    if (rack?.rows.some(row => row.bays.some(bay => bay.clearWidthMm === null || bay.clearWidthMm <= 0))) out.push("Una o varias bahías no tienen una luz libre válida.");
    if (rack?.anchorageStatus === "unknown") out.push("Condición de anclaje desconocida.");
    if (rack) {
      const totalBays = rack.rows.reduce((total, row) => total + row.bays.length, 0);
      if (rack.bayCount !== totalBays) out.push("El total de bahías no coincide con la distribución por alineaciones.");
      if (rack.rows.some(row => !row.name.trim() || row.bays.some(bay => !bay.name.trim()))) out.push("Hay alineaciones o bahías sin identificación.");
      if (rack.rows.some(row => row.bays.some(bay => bay.clearWidthMm !== null && bay.clearWidthMm <= 0))) out.push("La luz libre de cada bahía debe ser mayor que cero.");
      if (rack.levels.some(level => level.elevationMm !== null && level.elevationMm <= 0)) out.push("La cota de cada nivel debe ser mayor que cero.");
      if (rack.levels.some(level => level.elevationMm === null)) out.push("Hay niveles con cota pendiente.");
      if (rack.levels.some(level => level.beamLengthMm !== null && level.beamLengthMm <= 0)) out.push("La longitud de larguero debe ser mayor que cero.");
      if (rack.levels.some(level => level.beamLengthMm === null)) out.push("Hay niveles con longitud de larguero pendiente.");
      if (rack.levels.some(level => level.pallets === null)) out.push("Hay niveles sin número de palets definido.");
      if (rack.levels.some(level => level.pallets !== null && (!Number.isSafeInteger(level.pallets) || level.pallets < 1))) out.push("El número de palets por nivel debe ser un entero positivo.");
      const elevations = rack.levels.map(level => level.elevationMm);
      if (elevations.every((value): value is number => value !== null) && elevations.some((value, index) => index > 0 && value <= elevations[index - 1])) out.push("Las cotas de los niveles deben estar en orden ascendente y no repetirse.");
      if (rack.overallHeightMm !== null && elevations.some(value => value !== null && value >= rack.overallHeightMm!)) out.push("Un nivel de carga alcanza o supera la altura total declarada del rack.");
    }
    if (project.loadUnits.some(x => x.massKg === null || x.widthMm === null || x.depthMm === null || x.heightMm === null)) out.push("Una o varias unidades de carga tienen dimensiones o masa pendientes.");
    return out;
  }, [project]);
  const update = <K extends keyof Project>(key: K, value: Project[K]) => setProject(p => ({ ...p, [key]: value }));
  const exportJson = () => {
    const blob = new Blob([JSON.stringify({ ...project, exportedAt: new Date().toISOString() }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = `${(project.project.reference || project.project.name || "rackpilot-apr").replace(/[^a-z0-9-_]+/gi, "-")}.json`; a.click(); URL.revokeObjectURL(url);
  };
  const exportDossier = () => {
    const escapeHtml = (value: unknown) => String(value ?? "").replace(/[&<>"']/g, char => { const entities: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }; return entities[char] ?? char; });
    const format = (value: number | null, unit: string) => value === null ? "Pendiente" : `${new Intl.NumberFormat("es-ES").format(value)} ${unit}`;
    const rows = rack.rows.map(row => `<tr><td>${escapeHtml(row.name)}</td><td>${row.bays.map(bay => escapeHtml(bay.name)).join(", ")}</td><td>${row.bays.map(bay => format(bay.clearWidthMm, "mm")).join(" / ")}</td></tr>`).join("");
    const levels = rack.levels.map((level, index) => `<tr><td>${index + 1}</td><td>${format(level.elevationMm, "mm")}</td><td>${format(level.beamLengthMm, "mm")}</td><td>${format(level.pallets, "palets")}</td></tr>`).join("");
    const units = project.loadUnits.map(unit => `<tr><td>${escapeHtml(unit.name)}</td><td>${format(unit.widthMm, "mm")}</td><td>${format(unit.depthMm, "mm")}</td><td>${format(unit.heightMm, "mm")}</td><td>${format(unit.massKg, "kg")}</td></tr>`).join("");
    const warnings = issues.length ? issues.map(issue => `<li>${escapeHtml(issue)}</li>`).join("") : "<li>No se detectan pendientes en las validaciones geométricas básicas de APR-0. Esto no equivale a una validación estructural.</li>";
    const assumptions = project.assumptions.length ? project.assumptions.map(item => `<li>${escapeHtml(item)}</li>`).join("") : "<li>No se han registrado hipótesis en el proyecto.</li>";
    const drawings = buildAPRPrintDrawings(rack);
    const frameDrawing = buildAPRPrintFrame(rack);
    const implantationDrawing = buildAPRPrintImplantation(project);
    const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Expediente técnico - ${escapeHtml(project.project.name)}</title><style>
      @page{size:A4;margin:16mm}*{box-sizing:border-box}body{font:10pt/1.45 Arial,sans-serif;color:#202923;margin:0}h1{font-size:23pt;margin:4px 0 6px}h2{font-size:14pt;margin:22px 0 8px;border-bottom:1px solid #aeb8af;padding-bottom:5px}h3{font-size:11pt;margin:14px 0 6px}.eyebrow{font-size:8pt;letter-spacing:1.5px;color:#527066;font-weight:bold}.muted{color:#657168}.notice{border:1px solid #d59b52;background:#fff8eb;padding:10px 12px;margin:14px 0}.meta{display:grid;grid-template-columns:1fr 1fr;gap:8px 18px;margin:16px 0}.meta div{border-bottom:1px solid #e1e5e0;padding:5px 0}.meta b{display:block;font-size:8pt;color:#657168;text-transform:uppercase}.meta span{font-weight:600}table{width:100%;border-collapse:collapse;margin:8px 0 14px;font-size:9pt}th,td{text-align:left;padding:6px;border-bottom:1px solid #dfe4df;vertical-align:top}th{background:#f0f3ef;font-size:8pt;text-transform:uppercase}ul{padding-left:20px}li{margin:4px 0}.footer{margin-top:28px;border-top:1px solid #cbd2cb;padding-top:8px;font-size:8pt;color:#657168}.toolbar{position:sticky;top:0;background:#fff;padding:10px 0;border-bottom:1px solid #ddd;margin-bottom:18px}.toolbar button{padding:9px 14px;background:#24463e;color:white;border:0;border-radius:4px;cursor:pointer}@media print{.toolbar{display:none}h2{break-after:avoid}table{break-inside:avoid}tr{break-inside:avoid}}</style></head><body>
      <div class="toolbar"><button onclick="window.print()">Imprimir / Guardar como PDF</button> <span class="muted">Use el destino «Guardar como PDF» en el diálogo de impresión.</span></div>
      <span class="eyebrow">RACKPILOT · EXPEDIENTE DE DISEÑO</span><h1>${escapeHtml(project.project.name)}</h1><p class="muted">Documento de definición preliminar · Revisión ${escapeHtml(project.project.revision)} · Generado ${escapeHtml(new Date().toLocaleString("es-ES"))}</p>
      <div class="notice"><b>Alcance y limitación:</b> este expediente recoge los datos introducidos en APR-0 y sus validaciones geométricas básicas. No es un cálculo estructural, proyecto de ejecución, declaración de conformidad ni certificado de aptitud para uso. Los datos no documentados permanecen pendientes y requieren revisión por ingeniería.</div>
      <h2>1. Identificación</h2><div class="meta"><div><b>Referencia</b><span>${escapeHtml(project.project.reference || "Pendiente")}</span></div><div><b>Cliente</b><span>${escapeHtml(project.project.client || "Pendiente")}</span></div><div><b>Emplazamiento</b><span>${escapeHtml(project.project.location || "Pendiente")}</span></div><div><b>Estado</b><span>Borrador</span></div></div>
      <h2>2. Datos del almacén</h2><table><thead><tr><th>Anchura interior</th><th>Longitud interior</th><th>Altura libre</th></tr></thead><tbody><tr><td>${format(project.warehouse.internalWidthMm,"mm")}</td><td>${format(project.warehouse.internalLengthMm,"mm")}</td><td>${format(project.warehouse.clearHeightMm,"mm")}</td></tr></tbody></table>
      <h2>3. Unidades de carga</h2><table><thead><tr><th>Identificación</th><th>Anchura</th><th>Fondo</th><th>Altura</th><th>Masa</th></tr></thead><tbody>${units}</tbody></table>
      <h2>4. Configuración de almacenaje APR</h2><div class="meta"><div><b>Fabricante declarado</b><span>${escapeHtml(rack.manufacturer || "Pendiente")}</span></div><div><b>Familia</b><span>${escapeHtml(rack.family || "Pendiente")}</span></div><div><b>Modelo</b><span>${escapeHtml(rack.model || "Pendiente")}</span></div><div><b>Altura total</b><span>${format(rack.overallHeightMm,"mm")}</span></div><div><b>Fondo de bastidor</b><span>${format(rack.frameDepthMm,"mm")}</span></div><div><b>Estado de anclajes</b><span>${escapeHtml(rack.anchorageStatus === "documented" ? "Documentados (pendiente de revisión)" : rack.anchorageStatus === "pending_review" ? "Pendiente de revisión" : "Desconocido")}</span></div></div>
      <h3>Alineaciones y bahías</h3><table><thead><tr><th>Alineación</th><th>Bahías</th><th>Luces libres declaradas</th></tr></thead><tbody>${rows}</tbody></table>
      <h3>Niveles de carga</h3><table><thead><tr><th>Nivel</th><th>Cota</th><th>Longitud larguero</th><th>Palets por nivel</th></tr></thead><tbody>${levels}</tbody></table>${drawings}${frameDrawing}${implantationDrawing}
      <h2>6. Condiciones de operación</h2><div class="meta"><div><b>Equipo de manutención</b><span>${escapeHtml(project.operatingConditions.handlingEquipment || "Pendiente")}</span></div><div><b>Anchura de pasillo requerida</b><span>${format(project.operatingConditions.aisleRequirementMm,"mm")}</span></div><div><b>Perfil de operación</b><span>${escapeHtml(project.operatingConditions.operationProfile || "Pendiente")}</span></div></div>
      <h2>7. Hipótesis y observaciones</h2><ul>${assumptions}</ul>
      <h2>8. Pendientes y validaciones</h2><ul>${warnings}</ul>
      <h2>9. Despiece técnico preliminar</h2><table><thead><tr><th>Tipo</th><th>Código</th><th>Descripción</th><th>Modelo</th><th>Cantidad</th><th>Origen</th><th>Ubicación</th><th>Referencia</th></tr></thead><tbody>${rack.components.length ? rack.components.map(component => "<tr><td>" + escapeHtml(component.category) + "</td><td>" + escapeHtml(component.code || "Pendiente") + "</td><td>" + escapeHtml(component.description || "Pendiente") + "</td><td>" + escapeHtml(component.manufacturerModel || "Pendiente") + "</td><td>" + format(component.quantity, component.unit) + "</td><td>" + (component.quantityOrigin === "estimated" ? "Estimación geométrica/manual" : "Introducida manualmente") + "</td><td>" + escapeHtml(component.location || "Pendiente") + "</td><td>" + escapeHtml(rack.technicalReferences.find(ref => ref.id === component.sourceReferenceId)?.documentTitle || "Sin vincular") + "</td></tr>").join("") : "<tr><td colspan='8'>No se han registrado componentes.</td></tr>"}</tbody></table><p>El despiece es preliminar. Las cantidades generadas por reglas geométricas son estimaciones sujetas a revisión y no constituyen una lista de fabricación validada.</p>
      <h2>10. Fuentes y trazabilidad documental</h2><p>Fabricante seleccionado: ${escapeHtml(rack.manufacturer || "Pendiente")}. Referencia web: ${escapeHtml(rack.manufacturerSourceUrl || "Pendiente")}.</p><table><thead><tr><th>Componente</th><th>Documento</th><th>Revisión</th><th>Página / tabla</th><th>Estado</th><th>Fuente</th></tr></thead><tbody>${rack.technicalReferences.length ? rack.technicalReferences.map(ref => `<tr><td>${escapeHtml(ref.componentCode || "Pendiente")}</td><td>${escapeHtml(ref.documentTitle || "Pendiente")}</td><td>${escapeHtml(ref.revision || "Pendiente")}</td><td>${escapeHtml(ref.location || "Pendiente")}</td><td>${escapeHtml(ref.status === "verified" ? "Verificado por responsable" : ref.status === "identified" ? "Documento identificado" : "Pendiente")}</td><td>${escapeHtml(ref.url || "Pendiente")}</td></tr>`).join("") : "<tr><td colspan='6'>No se han registrado referencias por componente.</td></tr>"}</tbody></table><p>El estado «verificado» es una declaración de revisión registrada por el usuario; no certifica por sí mismo la validez técnica ni la aplicabilidad de capacidades. No se han importado ni inferido capacidades resistentes.</p>
      <h2>11. Revisión requerida por ingeniería</h2><ul><li>Contrastar geometría y distribución con el plano y las condiciones reales de la nave.</li><li>Confirmar unidades de carga, masas, tolerancias y condiciones de manipulación.</li><li>Identificar perfiles, materiales, uniones, placas base, anclajes y losa con documentación válida.</li><li>Definir acciones, hipótesis y combinaciones aplicables conforme a las normas y documentos vigentes.</li><li>Realizar las comprobaciones estructurales y emitir la documentación bajo responsabilidad del técnico competente.</li></ul>
      <div class="footer">RackPilot · Expediente preliminar generado desde los datos locales del proyecto. No sustituye documentación original de fabricante, inspección física ni validación de ingeniería.</div>
      </body></html>`;
    const popup = window.open("", "_blank");
    if (!popup) { alert("El navegador ha bloqueado la ventana. Permita ventanas emergentes para generar el expediente."); return; }
    popup.document.open(); popup.document.write(html); popup.document.close();
  };
  const importJson = async (file?: File) => {
    if (!file) return;
    try {
      const parsed: unknown = migrateProjectData(JSON.parse(await file.text()));
      if (!isProjectData(parsed)) throw new Error("El archivo no cumple el esquema APR 0.7.0 ni un esquema anterior compatible. No se han modificado los datos actuales.");
      setProject(parsed); alert("Proyecto importado y guardado localmente.");
    } catch (error) { alert(error instanceof Error ? error.message : "No se pudo importar el archivo."); }
    if (fileRef.current) fileRef.current.value = "";
  };
  const rack = project.rackConfigurations[0];
  const setRack = (patch: Partial<RackConfiguration>) => update("rackConfigurations", project.rackConfigurations.map((r, i) => i === 0 ? { ...r, ...patch } : r));
  const addLoadUnit = () => update("loadUnits", [...project.loadUnits, { id: crypto.randomUUID(), name: `Palet ${project.loadUnits.length + 1}`, widthMm: null, depthMm: null, heightMm: null, massKg: null }]);
  const updateLoadUnit = (id: string, patch: Partial<LoadUnit>) => update("loadUnits", project.loadUnits.map(unit => unit.id === id ? { ...unit, ...patch } : unit));
  const removeLoadUnit = (id: string) => {
    if (project.loadUnits.length <= 1) return alert("Debe conservar al menos una unidad de carga.");
    update("loadUnits", project.loadUnits.filter(unit => unit.id !== id));
  };
  const addLevel = () => setRack({ levels: [...rack.levels, { id: crypto.randomUUID(), elevationMm: null, beamLengthMm: null, pallets: null }] });
  const updateLevel = (id: string, patch: Partial<Level>) => setRack({ levels: rack.levels.map(level => level.id === id ? { ...level, ...patch } : level) });
  const removeLevel = (id: string) => {
    if (rack.levels.length <= 1) return alert("Debe conservar al menos un nivel de carga.");
    setRack({ levels: rack.levels.filter(level => level.id !== id) });
  };
  const addRow = () => {
    const rows = [...rack.rows, { id: crypto.randomUUID(), name: `Alineación ${rack.rows.length + 1}`, bays: [{ id: crypto.randomUUID(), name: "Bahía 1", clearWidthMm: null }], placement: { xMm: null, yMm: null, angleDeg: null }, footprintLengthMm: null, footprintDepthMm: null }];
    setRack({ rows, bayCount: rows.reduce((total, row) => total + row.bays.length, 0) });
  };
  const updateRow = (id: string, patch: Partial<RackRow>) => setRack({ rows: rack.rows.map(row => row.id === id ? { ...row, ...patch } : row) });
  const removeRow = (id: string) => {
    if (rack.rows.length <= 1) return alert("Debe conservar al menos una alineación.");
    const rows = rack.rows.filter(row => row.id !== id);
    setRack({ rows, bayCount: rows.reduce((total, row) => total + row.bays.length, 0) });
  };
  const addBay = (rowId: string) => {
    const rows = rack.rows.map(row => row.id === rowId ? { ...row, bays: [...row.bays, { id: crypto.randomUUID(), name: `Bahía ${row.bays.length + 1}`, clearWidthMm: null }] } : row);
    setRack({ rows, bayCount: rows.reduce((total, row) => total + row.bays.length, 0) });
  };
  const updateBay = (rowId: string, bayId: string, patch: Partial<Bay>) => setRack({ rows: rack.rows.map(row => row.id === rowId ? { ...row, bays: row.bays.map(bay => bay.id === bayId ? { ...bay, ...patch } : bay) } : row) });
  const generateGeometryBreakdown = () => {
    const rowBayCount = rack.rows.reduce((total, row) => total + row.bays.length, 0);
    if (!rack.rows.length || rack.rows.some(row => row.bays.length === 0) || rack.levels.length === 0) {
      alert("Para generar la propuesta geométrica debe existir al menos una alineación con bahías y un nivel de carga.");
      return;
    }
    const frameCount = rack.rows.reduce((total, row) => total + row.bays.length + 1, 0);
    const uprightCount = frameCount * 2;
    const beamCount = rowBayCount * rack.levels.length * 2;
    const ruleTag = "[RP-GEO-APR-01]";
    const retained = rack.components.filter(component => !component.notes.startsWith(ruleTag));
    const generated: ProjectComponent[] = [
      { id: crypto.randomUUID(), category: "frame_upright", code: "", description: "Puntal vertical de bastidor — propuesta geométrica", manufacturerModel: "", quantity: uprightCount, unit: "ud", quantityOrigin: "estimated", location: "Todas las alineaciones", sourceReferenceId: "", notes: ruleTag + " Regla preliminar: 2 puntales por bastidor; bastidores por alineación = bahías + 1. No contempla bastidores especiales, extremos compartidos ni configuraciones singulares. Revisar plano y fabricante." },
      { id: crypto.randomUUID(), category: "beam", code: "", description: "Larguero — pareja por bahía y nivel", manufacturerModel: "", quantity: beamCount, unit: "ud", quantityOrigin: "estimated", location: "Todas las alineaciones y niveles", sourceReferenceId: "", notes: ruleTag + " Regla preliminar: 2 largueros por bahía y nivel. Supone una pareja de largueros por nivel de carga en cada bahía. Confirmar configuración real, niveles, apoyos y soluciones de fabricante." }
    ];
    setRack({ components: [...retained, ...generated] });
  };
  const removeBay = (rowId: string, bayId: string) => {
    const target = rack.rows.find(row => row.id === rowId);
    if (!target || target.bays.length <= 1) return alert("Cada alineación debe conservar al menos una bahía.");
    const rows = rack.rows.map(row => row.id === rowId ? { ...row, bays: row.bays.filter(bay => bay.id !== bayId) } : row);
    setRack({ rows, bayCount: rows.reduce((total, row) => total + row.bays.length, 0) });
  };

  return <main className="apr-page">
    <div className="apr-topbar"><Link href="/"><ArrowLeft size={16}/> Volver a RackPilot</Link><span>APR-0 · ESPACIO DE TRABAJO</span></div>
    <div className="apr-heading"><div><span className="eyebrow">PROYECTO TÉCNICO / PALetIZACIÓN CONVENCIONAL</span><h1>Proyecto APR</h1><p>Defina la geometría, unidad de carga, configuración y procedencia de los datos. Esta fase organiza el proyecto; todavía no realiza cálculo resistente.</p></div><div className="apr-actions"><button onClick={() => fileRef.current?.click()}><FolderOpen size={16}/> Importar JSON</button><button onClick={exportJson}><Download size={16}/> Exportar JSON</button><button onClick={exportDossier}><FileJson size={16}/> Expediente PDF</button><button className="primary" onClick={() => setProject(blankProject())}><Plus size={16}/> Nuevo</button><input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={e => void importJson(e.target.files?.[0])}/></div></div>
    <div className="apr-status"><span><Save size={15}/> {saveError || (savedAt ? `Guardado local · ${savedAt}` : "Guardando…")}</span><span><FileJson size={15}/> Esquema 0.6.0</span><span><ShieldAlert size={15}/> Sin cálculo estructural</span></div>
    <section className="apr-panel"><div className="apr-panel-title"><span>01</span><div><h2>Identificación del proyecto</h2><p>Datos administrativos y de trazabilidad.</p></div></div><div className="apr-grid"><label className="apr-field"><span>Nombre del proyecto</span><input value={project.project.name} onChange={e => update("project", { ...project.project, name: e.target.value })}/></label><label className="apr-field"><span>Referencia</span><input value={project.project.reference} onChange={e => update("project", { ...project.project, reference: e.target.value })}/></label><label className="apr-field"><span>Cliente</span><input value={project.project.client} onChange={e => update("project", { ...project.project, client: e.target.value })}/></label><label className="apr-field"><span>Emplazamiento</span><input value={project.project.location} onChange={e => update("project", { ...project.project, location: e.target.value })}/></label></div></section>
    <section className="apr-panel"><div className="apr-panel-title"><span>02</span><div><h2>Geometría del almacén</h2><p>Introduzca dimensiones interiores conocidas. Los campos vacíos no se suponen.</p></div></div><div className="apr-grid three"><NumberField label="Anchura interior" unit="mm" value={project.warehouse.internalWidthMm} onChange={v => update("warehouse", { ...project.warehouse, internalWidthMm: v })}/><NumberField label="Longitud interior" unit="mm" value={project.warehouse.internalLengthMm} onChange={v => update("warehouse", { ...project.warehouse, internalLengthMm: v })}/><NumberField label="Altura libre" unit="mm" value={project.warehouse.clearHeightMm} onChange={v => update("warehouse", { ...project.warehouse, clearHeightMm: v })}/></div></section>
    <section className="apr-panel"><div className="apr-panel-title"><span>03</span><div><h2>Unidades de carga</h2><p>Registre cada tipo de unidad de carga que interviene en el proyecto.</p></div></div>{project.loadUnits.map((loadUnit, index) => <div className="apr-subsection" key={loadUnit.id}><div className="apr-subtitle">Unidad {index + 1}<button type="button" onClick={() => removeLoadUnit(loadUnit.id)} disabled={project.loadUnits.length <= 1}>Eliminar</button></div><div className="apr-grid"><label className="apr-field"><span>Identificación</span><input value={loadUnit.name} onChange={e => updateLoadUnit(loadUnit.id, { name: e.target.value })}/></label><NumberField label="Ancho" unit="mm" value={loadUnit.widthMm} onChange={v => updateLoadUnit(loadUnit.id, { widthMm: v })}/><NumberField label="Profundidad" unit="mm" value={loadUnit.depthMm} onChange={v => updateLoadUnit(loadUnit.id, { depthMm: v })}/><NumberField label="Altura total" unit="mm" value={loadUnit.heightMm} onChange={v => updateLoadUnit(loadUnit.id, { heightMm: v })}/><NumberField label="Masa bruta" unit="kg" value={loadUnit.massKg} onChange={v => updateLoadUnit(loadUnit.id, { massKg: v })}/></div></div>)}<div className="apr-actions"><button type="button" onClick={addLoadUnit}><Plus size={15}/> Añadir unidad de carga</button></div></section>
    <section className="apr-panel"><div className="apr-panel-title"><span>04</span><div><h2>Configuración APR</h2><p>Seleccione un fabricante del catálogo y registre familia, modelo y fuentes exactas. <Link href="/catalogo">Consultar catálogo técnico</Link>. No se asignan propiedades mecánicas por defecto.</p></div></div><div className="apr-grid"><label className="apr-field"><span>Fabricante del catálogo</span><select value={rack.manufacturerId || "custom"} onChange={e => { const selected = manufacturers.find(item => item.id === e.target.value); setRack(selected ? { manufacturerId: selected.id, manufacturer: selected.name, manufacturerSourceUrl: selected.url } : { manufacturerId: "", manufacturer: "", manufacturerSourceUrl: "" }); }}><option value="custom">Fabricante no catalogado / introducir manualmente</option>{manufacturers.filter(item => item.systems.includes("APR")).map(item => <option key={item.id} value={item.id}>{item.name} · {item.id}</option>)}</select></label>{!rack.manufacturerId && <label className="apr-field"><span>Fabricante (texto libre)</span><input value={rack.manufacturer} onChange={e => setRack({ manufacturer: e.target.value })} placeholder="Pendiente de identificar"/></label>}<label className="apr-field"><span>Familia</span><input value={rack.family} onChange={e => setRack({ family: e.target.value })} placeholder="Familia de producto"/></label><label className="apr-field"><span>Modelo / referencia</span><input value={rack.model} onChange={e => setRack({ model: e.target.value })} placeholder="Referencia exacta"/></label><NumberField label="Altura total" unit="mm" value={rack.overallHeightMm} onChange={v => setRack({ overallHeightMm: v })}/><NumberField label="Profundidad de bastidor" unit="mm" value={rack.frameDepthMm} onChange={v => setRack({ frameDepthMm: v })}/><label className="apr-field"><span>Total de bahías</span><input readOnly value={rack.rows.reduce((total, row) => total + row.bays.length, 0)}/></label><label className="apr-field"><span>Referencia web del fabricante</span><input value={rack.manufacturerSourceUrl} onChange={e => setRack({ manufacturerSourceUrl: e.target.value })} placeholder="URL oficial o ficha de producto"/></label><label className="apr-field"><span>Estado de anclajes</span><select value={rack.anchorageStatus} onChange={e => setRack({ anchorageStatus: e.target.value as typeof rack.anchorageStatus })}><option value="unknown">Desconocido</option><option value="pending_review">Pendiente de revisión</option><option value="documented">Documentado (no verificado)</option></select></label></div><div className="apr-subtitle">Referencias documentales por componente</div><p className="apr-help">Registre la fuente exacta que respalda cada componente. Identificar un documento no significa que sus valores estén verificados.</p>{rack.technicalReferences.map((ref, index) => <div className="apr-subsection" key={ref.id}><div className="apr-subtitle">Referencia {index + 1}<button type="button" onClick={() => setRack({ technicalReferences: rack.technicalReferences.filter(item => item.id !== ref.id) })}>Eliminar</button></div><div className="apr-grid"><label className="apr-field"><span>Código de componente</span><input value={ref.componentCode} onChange={e => setRack({ technicalReferences: rack.technicalReferences.map(item => item.id === ref.id ? { ...item, componentCode: e.target.value } : item) })} placeholder="Ej. puntal / larguero / anclaje"/></label><label className="apr-field"><span>Documento / ficha</span><input value={ref.documentTitle} onChange={e => setRack({ technicalReferences: rack.technicalReferences.map(item => item.id === ref.id ? { ...item, documentTitle: e.target.value } : item) })} placeholder="Título exacto"/></label><label className="apr-field"><span>Revisión / edición</span><input value={ref.revision} onChange={e => setRack({ technicalReferences: rack.technicalReferences.map(item => item.id === ref.id ? { ...item, revision: e.target.value } : item) })} placeholder="Revisión y fecha"/></label><label className="apr-field"><span>Página / tabla / apartado</span><input value={ref.location} onChange={e => setRack({ technicalReferences: rack.technicalReferences.map(item => item.id === ref.id ? { ...item, location: e.target.value } : item) })} placeholder="Localización exacta"/></label><label className="apr-field"><span>URL o ruta documental</span><input value={ref.url} onChange={e => setRack({ technicalReferences: rack.technicalReferences.map(item => item.id === ref.id ? { ...item, url: e.target.value } : item) })} placeholder="Enlace o referencia interna"/></label><label className="apr-field"><span>Estado de la referencia</span><select value={ref.status} onChange={e => setRack({ technicalReferences: rack.technicalReferences.map(item => item.id === ref.id ? { ...item, status: e.target.value as TechnicalReference["status"] } : item) })}><option value="pending">Pendiente</option><option value="identified">Documento identificado</option><option value="verified">Verificado por responsable</option></select></label></div></div>)}<div className="apr-actions"><button type="button" onClick={() => setRack({ technicalReferences: [...rack.technicalReferences, { id: crypto.randomUUID(), componentCode: "", documentTitle: "", revision: "", location: "", url: "", status: "pending" }] })}><Plus size={15}/> Añadir referencia documental</button></div><div className="apr-subtitle">Despiece técnico preliminar</div><p className="apr-help">Puede generar una propuesta geométrica para puntales y largueros a partir de las alineaciones, bahías y niveles definidos. Las reglas son estimaciones preliminares, reemplazables y sujetas a revisión; no generan diagonales, placas base, anclajes ni accesorios.</p><div className="apr-actions"><button type="button" onClick={generateGeometryBreakdown}><Calculator size={15}/> Generar / actualizar propuesta geométrica</button></div>
      <p className="apr-help">Registre los elementos previstos para presupuesto y revisión. Las cantidades manuales y estimadas se distinguen. La regla geométrica solo se ejecuta cuando se solicita y sus resultados requieren revisión; no representan una lista de fabricación validada.</p>
      {rack.components.map((component, index) => <div className="apr-subsection" key={component.id}>
        <div className="apr-subtitle">Componente {index + 1}<button type="button" onClick={() => setRack({ components: rack.components.filter(item => item.id !== component.id) })}>Eliminar</button></div>
        <div className="apr-grid">
          <label className="apr-field"><span>Tipo</span><select value={component.category} onChange={e => setRack({ components: rack.components.map(item => item.id === component.id ? { ...item, category: e.target.value as ProjectComponent["category"] } : item) })}>
            <option value="frame_upright">Puntal de bastidor</option><option value="frame_bracing">Diagonal / arriostramiento</option><option value="beam">Larguero</option><option value="connector">Conector</option><option value="base_plate">Placa base</option><option value="anchor">Anclaje</option><option value="protector">Protección</option><option value="accessory">Accesorio</option><option value="other">Otro</option>
          </select></label>
          <label className="apr-field"><span>Código de componente</span><input value={component.code} onChange={e => setRack({ components: rack.components.map(item => item.id === component.id ? { ...item, code: e.target.value } : item) })} placeholder="Código exacto o pendiente"/></label>
          <label className="apr-field"><span>Descripción</span><input value={component.description} onChange={e => setRack({ components: rack.components.map(item => item.id === component.id ? { ...item, description: e.target.value } : item) })} placeholder="Descripción del elemento"/></label>
          <label className="apr-field"><span>Modelo / referencia fabricante</span><input value={component.manufacturerModel} onChange={e => setRack({ components: rack.components.map(item => item.id === component.id ? { ...item, manufacturerModel: e.target.value } : item) })} placeholder="Sin inferir"/></label>
          <NumberField label="Cantidad" unit={component.unit} value={component.quantity} onChange={v => setRack({ components: rack.components.map(item => item.id === component.id ? { ...item, quantity: v } : item) })}/>
          <label className="apr-field"><span>Unidad</span><select value={component.unit} onChange={e => setRack({ components: rack.components.map(item => item.id === component.id ? { ...item, unit: e.target.value as ProjectComponent["unit"] } : item) })}><option value="ud">Unidades</option><option value="m">Metros</option><option value="set">Conjuntos</option><option value="other">Otra</option></select></label>
          <label className="apr-field"><span>Origen de cantidad</span><select value={component.quantityOrigin} onChange={e => setRack({ components: rack.components.map(item => item.id === component.id ? { ...item, quantityOrigin: e.target.value as ProjectComponent["quantityOrigin"] } : item) })}><option value="manual">Introducida manualmente</option><option value="estimated">Estimación manual</option></select></label>
          <label className="apr-field"><span>Ubicación / posición</span><input value={component.location} onChange={e => setRack({ components: rack.components.map(item => item.id === component.id ? { ...item, location: e.target.value } : item) })} placeholder="Ej. alineación 1, bahía 2"/></label>
          <label className="apr-field"><span>Referencia documental</span><select value={component.sourceReferenceId} onChange={e => setRack({ components: rack.components.map(item => item.id === component.id ? { ...item, sourceReferenceId: e.target.value } : item) })}><option value="">Sin vincular</option>{rack.technicalReferences.map(ref => <option key={ref.id} value={ref.id}>{ref.componentCode || "Componente"} · {ref.documentTitle || "Documento pendiente"}</option>)}</select></label>
          <label className="apr-field"><span>Notas / criterio de cantidad</span><input value={component.notes} onChange={e => setRack({ components: rack.components.map(item => item.id === component.id ? { ...item, notes: e.target.value } : item) })} placeholder="Criterio o aclaración"/></label>
        </div>
      </div>)}
      <div className="apr-actions"><button type="button" onClick={() => setRack({ components: [...rack.components, { id: crypto.randomUUID(), category: "other", code: "", description: "", manufacturerModel: "", quantity: null, unit: "ud", quantityOrigin: "manual", location: "", sourceReferenceId: "", notes: "" }] })}><Plus size={15}/> Añadir componente al despiece</button></div>
      <div className="apr-subtitle">Alineaciones y bahías</div>{rack.rows.map((row, rowIndex) => <div className="apr-subsection" key={row.id}><div className="apr-subtitle">Alineación {rowIndex + 1}<button type="button" onClick={() => removeRow(row.id)} disabled={rack.rows.length <= 1}>Eliminar alineación</button></div><label className="apr-field"><span>Nombre de alineación</span><input value={row.name} onChange={e => updateRow(row.id, { name: e.target.value })}/></label><div className="apr-bay-list">{row.bays.map((bay, bayIndex) => <div className="apr-bay-editor" key={bay.id}><label className="apr-field"><span>Bahía {bayIndex + 1} · Identificación</span><input value={bay.name} onChange={e => updateBay(row.id, bay.id, { name: e.target.value })}/></label><NumberField label="Luz libre de bahía" unit="mm" value={bay.clearWidthMm} onChange={v => updateBay(row.id, bay.id, { clearWidthMm: v })}/><button type="button" onClick={() => removeBay(row.id, bay.id)} disabled={row.bays.length <= 1}>Eliminar bahía</button></div>)}</div><div className="apr-actions"><button type="button" onClick={() => addBay(row.id)}><Plus size={15}/> Añadir bahía a esta alineación</button></div></div>)}<div className="apr-actions"><button type="button" onClick={addRow}><Plus size={15}/> Añadir alineación</button></div><APRDrawings rack={rack}/><APRFrameView data={rack}/><div className="apr-subtitle">Niveles de carga</div>{rack.levels.map((level, index) => <div className="apr-subsection" key={level.id}><div className="apr-subtitle">Nivel {index + 1}<button type="button" onClick={() => removeLevel(level.id)} disabled={rack.levels.length <= 1}>Eliminar</button></div><div className="apr-grid three"><NumberField label="Cota del nivel" unit="mm" value={level.elevationMm} onChange={v => updateLevel(level.id, { elevationMm: v })}/><NumberField label="Longitud de larguero" unit="mm" value={level.beamLengthMm} onChange={v => updateLevel(level.id, { beamLengthMm: v })}/><NumberField label="Palets por nivel" unit="unidades" value={level.pallets} onChange={v => updateLevel(level.id, { pallets: v })}/></div></div>)}<div className="apr-actions"><button type="button" onClick={addLevel}><Plus size={15}/> Añadir nivel</button></div></section>
    <section className="apr-panel"><div className="apr-panel-title"><span>05</span><div><h2>Condiciones de operación</h2><p>Datos del equipo y del régimen operativo, sujetos a fuente.</p></div></div><div className="apr-grid"><label className="apr-field"><span>Equipo de manutención</span><input value={project.operatingConditions.handlingEquipment} onChange={e => update("operatingConditions", { ...project.operatingConditions, handlingEquipment: e.target.value })}/></label><NumberField label="Pasillo requerido" unit="mm" value={project.operatingConditions.aisleRequirementMm} onChange={v => update("operatingConditions", { ...project.operatingConditions, aisleRequirementMm: v })}/><label className="apr-field"><span>Perfil operativo</span><input value={project.operatingConditions.operationProfile} onChange={e => update("operatingConditions", { ...project.operatingConditions, operationProfile: e.target.value })}/></label></div></section>
    <section className="apr-review"><div><span className="eyebrow">CONTROL DE ENTRADAS</span><h2>Revisión de datos</h2><p>{issues.length ? `${issues.length} observaciones pendientes. No se ejecutan comprobaciones resistentes.` : "Entradas básicas completas; esto no valida el diseño estructural."}</p></div><ul>{issues.map((issue, i) => <li key={i}><ShieldAlert size={15}/>{issue}</li>)}</ul><div className="apr-review-foot"><b>Estado: {issues.length ? "PENDIENTE / BLOQUEADO" : "DATOS BÁSICOS COMPLETOS"}</b><span>APR-0 no emite resultados de resistencia ni conformidad.</span></div></section>
    <div className="apr-footer"><button onClick={() => { if (confirm("¿Eliminar el proyecto guardado en este navegador y crear uno nuevo?")) setProject(blankProject()); }}><Trash2 size={15}/> Restablecer proyecto local</button><span>Los datos permanecen en este navegador hasta que exporte una copia JSON.</span></div>
  </main>;
}

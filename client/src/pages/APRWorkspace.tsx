import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Download, FileJson, FolderOpen, Plus, Save, ShieldAlert, Trash2 } from "lucide-react";
import { Link } from "wouter";

type LoadUnit = { id: string; name: string; widthMm: number | null; depthMm: number | null; heightMm: number | null; massKg: number | null };
type Level = { id: string; elevationMm: number | null; beamLengthMm: number | null; pallets: number | null };
type Project = {
  schemaVersion: "0.1.0"; app: { name: "RackPilot"; version: string }; exportedAt?: string;
  project: { id: string; name: string; reference: string; client: string; location: string; revision: number; status: "draft" };
  warehouse: { internalWidthMm: number | null; internalLengthMm: number | null; clearHeightMm: number | null };
  loadUnits: LoadUnit[];
  operatingConditions: { handlingEquipment: string; aisleRequirementMm: number | null; operationProfile: string };
  rackConfigurations: Array<{ id: string; systemType: "APR"; manufacturer: string; family: string; model: string; overallHeightMm: number | null; frameDepthMm: number | null; bayCount: number | null; levels: Level[]; anchorageStatus: "unknown" | "documented" | "pending_review" }>;
  assumptions: string[]; validationIssues: Array<{ code: string; severity: "blocking" | "warning"; message: string }>; checkRuns: never[];
};
const blankProject = (): Project => ({
  schemaVersion: "0.1.0", app: { name: "RackPilot", version: "1.1.0" },
  project: { id: crypto.randomUUID(), name: "Nuevo proyecto APR", reference: "", client: "", location: "", revision: 1, status: "draft" },
  warehouse: { internalWidthMm: null, internalLengthMm: null, clearHeightMm: null },
  loadUnits: [{ id: crypto.randomUUID(), name: "Palet 1", widthMm: null, depthMm: null, heightMm: null, massKg: null }],
  operatingConditions: { handlingEquipment: "", aisleRequirementMm: null, operationProfile: "" },
  rackConfigurations: [{ id: crypto.randomUUID(), systemType: "APR", manufacturer: "", family: "", model: "", overallHeightMm: null, frameDepthMm: null, bayCount: null, levels: [{ id: crypto.randomUUID(), elevationMm: null, beamLengthMm: null, pallets: null }], anchorageStatus: "unknown" }],
  assumptions: [], validationIssues: [], checkRuns: []
});
const STORAGE_KEY = "rackpilot.apr.project.v1";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function isNullableNumber(value: unknown): boolean {
  return value === null || (typeof value === "number" && Number.isFinite(value) && value >= 0);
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
function isProjectData(value: unknown): value is Project {
  if (!isRecord(value) || value.schemaVersion !== "0.1.0" || !isRecord(value.app) ||
      value.app.name !== "RackPilot" || !isText(value.app.version) ||
      !isRecord(value.project) || !isText(value.project.id) || !isText(value.project.name) ||
      !isText(value.project.reference) || !isText(value.project.client) ||
      !isText(value.project.location) || typeof value.project.revision !== "number" || !Number.isInteger(value.project.revision) || value.project.revision < 1 ||
      value.project.status !== "draft" || !isRecord(value.warehouse) ||
      !isNullableNumber(value.warehouse.internalWidthMm) ||
      !isNullableNumber(value.warehouse.internalLengthMm) ||
      !isNullableNumber(value.warehouse.clearHeightMm) ||
      !Array.isArray(value.loadUnits) || value.loadUnits.length < 1 || !value.loadUnits.every(isLoadUnit) ||
      !isRecord(value.operatingConditions) ||
      !isText(value.operatingConditions.handlingEquipment) ||
      !isNullableNumber(value.operatingConditions.aisleRequirementMm) ||
      !isText(value.operatingConditions.operationProfile) ||
      !Array.isArray(value.rackConfigurations) || value.rackConfigurations.length < 1 ||
      !value.rackConfigurations.every((rack) => isRecord(rack) &&
        isText(rack.id) && rack.systemType === "APR" &&
        isText(rack.manufacturer) && isText(rack.family) && isText(rack.model) &&
        isNullableNumber(rack.overallHeightMm) && isNullableNumber(rack.frameDepthMm) &&
        isNullablePositiveInteger(rack.bayCount) && Array.isArray(rack.levels) &&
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
    const parsed: unknown = JSON.parse(raw);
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
    if (rack && (rack.overallHeightMm === null || rack.frameDepthMm === null || rack.bayCount === null)) out.push("Geometría principal del rack APR incompleta.");
    if (rack?.anchorageStatus === "unknown") out.push("Condición de anclaje desconocida.");
    if (project.loadUnits.some(x => x.massKg === null || x.widthMm === null || x.depthMm === null || x.heightMm === null)) out.push("Una o varias unidades de carga tienen dimensiones o masa pendientes.");
    if (rack?.levels.some(level => level.pallets !== null && (!Number.isSafeInteger(level.pallets) || level.pallets < 1))) out.push("El número de palets por nivel debe ser un entero positivo.");
    return out;
  }, [project]);
  const update = <K extends keyof Project>(key: K, value: Project[K]) => setProject(p => ({ ...p, [key]: value }));
  const exportJson = () => {
    const blob = new Blob([JSON.stringify({ ...project, exportedAt: new Date().toISOString() }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = `${(project.project.reference || project.project.name || "rackpilot-apr").replace(/[^a-z0-9-_]+/gi, "-")}.json`; a.click(); URL.revokeObjectURL(url);
  };
  const importJson = async (file?: File) => {
    if (!file) return;
    try {
      const parsed: unknown = JSON.parse(await file.text());
      if (!isProjectData(parsed)) throw new Error("El archivo no cumple el esquema APR 0.1.0 o contiene campos incompatibles. No se han modificado los datos actuales.");
      setProject(parsed); alert("Proyecto importado y guardado localmente.");
    } catch (error) { alert(error instanceof Error ? error.message : "No se pudo importar el archivo."); }
    if (fileRef.current) fileRef.current.value = "";
  };
  const rack = project.rackConfigurations[0];
  const setRack = (patch: Partial<Project["rackConfigurations"][number]>) => update("rackConfigurations", project.rackConfigurations.map((r, i) => i === 0 ? { ...r, ...patch } : r));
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
  return <main className="apr-page">
    <div className="apr-topbar"><Link href="/"><ArrowLeft size={16}/> Volver a RackPilot</Link><span>APR-0 · ESPACIO DE TRABAJO</span></div>
    <div className="apr-heading"><div><span className="eyebrow">PROYECTO TÉCNICO / PALetIZACIÓN CONVENCIONAL</span><h1>Proyecto APR</h1><p>Defina la geometría, unidad de carga, configuración y procedencia de los datos. Esta fase organiza el proyecto; todavía no realiza cálculo resistente.</p></div><div className="apr-actions"><button onClick={() => fileRef.current?.click()}><FolderOpen size={16}/> Importar JSON</button><button onClick={exportJson}><Download size={16}/> Exportar JSON</button><button className="primary" onClick={() => setProject(blankProject())}><Plus size={16}/> Nuevo</button><input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={e => void importJson(e.target.files?.[0])}/></div></div>
    <div className="apr-status"><span><Save size={15}/> {saveError || (savedAt ? `Guardado local · ${savedAt}` : "Guardando…")}</span><span><FileJson size={15}/> Esquema 0.1.0</span><span><ShieldAlert size={15}/> Sin cálculo estructural</span></div>
    <section className="apr-panel"><div className="apr-panel-title"><span>01</span><div><h2>Identificación del proyecto</h2><p>Datos administrativos y de trazabilidad.</p></div></div><div className="apr-grid"><label className="apr-field"><span>Nombre del proyecto</span><input value={project.project.name} onChange={e => update("project", { ...project.project, name: e.target.value })}/></label><label className="apr-field"><span>Referencia</span><input value={project.project.reference} onChange={e => update("project", { ...project.project, reference: e.target.value })}/></label><label className="apr-field"><span>Cliente</span><input value={project.project.client} onChange={e => update("project", { ...project.project, client: e.target.value })}/></label><label className="apr-field"><span>Emplazamiento</span><input value={project.project.location} onChange={e => update("project", { ...project.project, location: e.target.value })}/></label></div></section>
    <section className="apr-panel"><div className="apr-panel-title"><span>02</span><div><h2>Geometría del almacén</h2><p>Introduzca dimensiones interiores conocidas. Los campos vacíos no se suponen.</p></div></div><div className="apr-grid three"><NumberField label="Anchura interior" unit="mm" value={project.warehouse.internalWidthMm} onChange={v => update("warehouse", { ...project.warehouse, internalWidthMm: v })}/><NumberField label="Longitud interior" unit="mm" value={project.warehouse.internalLengthMm} onChange={v => update("warehouse", { ...project.warehouse, internalLengthMm: v })}/><NumberField label="Altura libre" unit="mm" value={project.warehouse.clearHeightMm} onChange={v => update("warehouse", { ...project.warehouse, clearHeightMm: v })}/></div></section>
    <section className="apr-panel"><div className="apr-panel-title"><span>03</span><div><h2>Unidades de carga</h2><p>Registre cada tipo de unidad de carga que interviene en el proyecto.</p></div></div>{project.loadUnits.map((loadUnit, index) => <div className="apr-subsection" key={loadUnit.id}><div className="apr-subtitle">Unidad {index + 1}<button type="button" onClick={() => removeLoadUnit(loadUnit.id)} disabled={project.loadUnits.length <= 1}>Eliminar</button></div><div className="apr-grid"><label className="apr-field"><span>Identificación</span><input value={loadUnit.name} onChange={e => updateLoadUnit(loadUnit.id, { name: e.target.value })}/></label><NumberField label="Ancho" unit="mm" value={loadUnit.widthMm} onChange={v => updateLoadUnit(loadUnit.id, { widthMm: v })}/><NumberField label="Profundidad" unit="mm" value={loadUnit.depthMm} onChange={v => updateLoadUnit(loadUnit.id, { depthMm: v })}/><NumberField label="Altura total" unit="mm" value={loadUnit.heightMm} onChange={v => updateLoadUnit(loadUnit.id, { heightMm: v })}/><NumberField label="Masa bruta" unit="kg" value={loadUnit.massKg} onChange={v => updateLoadUnit(loadUnit.id, { massKg: v })}/></div></div>)}<div className="apr-actions"><button type="button" onClick={addLoadUnit}><Plus size={15}/> Añadir unidad de carga</button></div></section>
    <section className="apr-panel"><div className="apr-panel-title"><span>04</span><div><h2>Configuración APR</h2><p>Identifique el sistema y los datos de catálogo. No se asignan propiedades mecánicas por defecto.</p></div></div><div className="apr-grid"><label className="apr-field"><span>Fabricante</span><input value={rack.manufacturer} onChange={e => setRack({ manufacturer: e.target.value })} placeholder="Pendiente de identificar"/></label><label className="apr-field"><span>Familia</span><input value={rack.family} onChange={e => setRack({ family: e.target.value })} placeholder="Familia de producto"/></label><label className="apr-field"><span>Modelo / referencia</span><input value={rack.model} onChange={e => setRack({ model: e.target.value })} placeholder="Referencia exacta"/></label><NumberField label="Altura total" unit="mm" value={rack.overallHeightMm} onChange={v => setRack({ overallHeightMm: v })}/><NumberField label="Profundidad de bastidor" unit="mm" value={rack.frameDepthMm} onChange={v => setRack({ frameDepthMm: v })}/><NumberField label="Número de bahías" unit="unidades" value={rack.bayCount} onChange={v => setRack({ bayCount: v })}/><label className="apr-field"><span>Estado de anclajes</span><select value={rack.anchorageStatus} onChange={e => setRack({ anchorageStatus: e.target.value as typeof rack.anchorageStatus })}><option value="unknown">Desconocido</option><option value="pending_review">Pendiente de revisión</option><option value="documented">Documentado (no verificado)</option></select></label></div><div className="apr-subtitle">Niveles de carga</div>{rack.levels.map((level, index) => <div className="apr-subsection" key={level.id}><div className="apr-subtitle">Nivel {index + 1}<button type="button" onClick={() => removeLevel(level.id)} disabled={rack.levels.length <= 1}>Eliminar</button></div><div className="apr-grid three"><NumberField label="Cota del nivel" unit="mm" value={level.elevationMm} onChange={v => updateLevel(level.id, { elevationMm: v })}/><NumberField label="Longitud de larguero" unit="mm" value={level.beamLengthMm} onChange={v => updateLevel(level.id, { beamLengthMm: v })}/><NumberField label="Palets por nivel" unit="unidades" value={level.pallets} onChange={v => updateLevel(level.id, { pallets: v })}/></div></div>)}<div className="apr-actions"><button type="button" onClick={addLevel}><Plus size={15}/> Añadir nivel</button></div></section>
    <section className="apr-panel"><div className="apr-panel-title"><span>05</span><div><h2>Condiciones de operación</h2><p>Datos del equipo y del régimen operativo, sujetos a fuente.</p></div></div><div className="apr-grid"><label className="apr-field"><span>Equipo de manutención</span><input value={project.operatingConditions.handlingEquipment} onChange={e => update("operatingConditions", { ...project.operatingConditions, handlingEquipment: e.target.value })}/></label><NumberField label="Pasillo requerido" unit="mm" value={project.operatingConditions.aisleRequirementMm} onChange={v => update("operatingConditions", { ...project.operatingConditions, aisleRequirementMm: v })}/><label className="apr-field"><span>Perfil operativo</span><input value={project.operatingConditions.operationProfile} onChange={e => update("operatingConditions", { ...project.operatingConditions, operationProfile: e.target.value })}/></label></div></section>
    <section className="apr-review"><div><span className="eyebrow">CONTROL DE ENTRADAS</span><h2>Revisión de datos</h2><p>{issues.length ? `${issues.length} observaciones pendientes. No se ejecutan comprobaciones resistentes.` : "Entradas básicas completas; esto no valida el diseño estructural."}</p></div><ul>{issues.map((issue, i) => <li key={i}><ShieldAlert size={15}/>{issue}</li>)}</ul><div className="apr-review-foot"><b>Estado: {issues.length ? "PENDIENTE / BLOQUEADO" : "DATOS BÁSICOS COMPLETOS"}</b><span>APR-0 no emite resultados de resistencia ni conformidad.</span></div></section>
    <div className="apr-footer"><button onClick={() => { if (confirm("¿Eliminar el proyecto guardado en este navegador y crear uno nuevo?")) setProject(blankProject()); }}><Trash2 size={15}/> Restablecer proyecto local</button><span>Los datos permanecen en este navegador hasta que exporte una copia JSON.</span></div>
  </main>;
}

import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, Plus, Trash2, Save, AlertTriangle } from "lucide-react";

type Placement = { xMm: number | null; yMm: number | null; angleDeg: number | null };
type Row = { id: string; name: string; bays: unknown[]; placement: Placement; footprintLengthMm: number | null; footprintDepthMm: number | null };
type Obstacle = { id: string; name: string; xMm: number | null; yMm: number | null; widthMm: number | null; depthMm: number | null };
type MobileEnvelope = { id: string; name: string; kind: "load_unit" | "handling_equipment"; xMm: number | null; yMm: number | null; widthMm: number | null; depthMm: number | null; angleDeg: number | null; source: string };
type Project = { schemaVersion: string; project: { name: string }; warehouse: { internalWidthMm: number | null; internalLengthMm: number | null }; rackConfigurations: Array<{ rows: Row[] }>; siteObstacles: Obstacle[]; mobileEnvelopes: MobileEnvelope[] };
const KEY = "rackpilot.apr.project.v1";
const num = (v: string) => v.trim() === "" ? null : Number.isFinite(Number(v)) ? Number(v) : null;
const corners = (x: number, y: number, w: number, d: number, a: number) => {
  const r = a * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
  return [[0,0],[w,0],[w,d],[0,d]].map(([px,py]) => [x + px*c - py*s, y + px*s + py*c]);
};
const axes = (poly: number[][]) => poly.map((p,i) => { const q=poly[(i+1)%poly.length]; return [-(q[1]-p[1]),q[0]-p[0]]; });
const overlaps = (a: number[][], b: number[][]) => [...axes(a),...axes(b)].every(([nx,ny]) => {
  const pa=a.map(([x,y])=>x*nx+y*ny), pb=b.map(([x,y])=>x*nx+y*ny);
  return Math.max(...pa) >= Math.min(...pb)-1e-7 && Math.max(...pb) >= Math.min(...pa)-1e-7;
});
function Field({label,value,unit,onChange}:{label:string;value:number|null;unit:string;onChange:(v:number|null)=>void}) {
  return <label className="apr-field"><span>{label}</span><div><input type="number" step="any" value={value ?? ""} placeholder="Pendiente" onChange={e=>onChange(num(e.target.value))}/><small>{unit}</small></div></label>;
}
export default function APRImplantation() {
  const [project,setProject]=useState<Project|null>(null);
  const [message,setMessage]=useState("");
  useEffect(()=>{try{const raw=localStorage.getItem(KEY);if(!raw){setMessage("No hay un proyecto APR guardado en este navegador.");return;}const p=JSON.parse(raw) as Project;if(p.schemaVersion!=="0.6.0"||!p.rackConfigurations?.[0]?.rows){setMessage("El proyecto no tiene el esquema APR 0.5.0. Abra primero Proyecto APR para actualizarlo.");return;}setProject(p);}catch{setMessage("No se pudo leer el proyecto local.");}},[]);
  const rack=project?.rackConfigurations[0];
  const save=(next:Project)=>{setProject(next);try{localStorage.setItem(KEY,JSON.stringify(next));setMessage("Implantación guardada localmente.");}catch{setMessage("No se pudo guardar. Exporte una copia del proyecto desde Proyecto APR.");}};
  const updateRow=(id:string,patch:Partial<Row>)=>{if(!project||!rack)return;save({...project,rackConfigurations:project.rackConfigurations.map((r,i)=>i===0?{...r,rows:r.rows.map(row=>row.id===id?{...row,...patch}:row)}:r)});};
  const updateObstacle=(id:string,patch:Partial<Obstacle>)=>{if(!project)return;save({...project,siteObstacles:project.siteObstacles.map(o=>o.id===id?{...o,...patch}:o)});};
  const updateEnvelope=(id:string,patch:Partial<MobileEnvelope>)=>{if(!project)return;save({...project,mobileEnvelopes:project.mobileEnvelopes.map(o=>o.id===id?{...o,...patch}:o)});};
  const checks=useMemo(()=>{
    if(!project||!rack)return [];
    const result:string[]=[];
    const width=project.warehouse.internalWidthMm,length=project.warehouse.internalLengthMm;
    const rects=rack.rows.map(row=>({row,valid:row.placement.xMm!==null&&row.placement.yMm!==null&&row.placement.angleDeg!==null&&row.footprintLengthMm!==null&&row.footprintLengthMm>0&&row.footprintDepthMm!==null&&row.footprintDepthMm>0,poly:null as number[][]|null}));
    for(const item of rects){const {row}=item;if(!item.valid){result.push(row.name+": posición, orientación y dimensiones exteriores de implantación pendientes.");continue;}item.poly=corners(row.placement.xMm!,row.placement.yMm!,row.footprintLengthMm!,row.footprintDepthMm!,row.placement.angleDeg!);if(width!==null&&length!==null&&item.poly.some(([x,y])=>x<0||y<0||x>width||y>length))result.push(row.name+": la huella declarada rebasa los límites interiores de la nave.");}
    for(let i=0;i<rects.length;i++)for(let j=i+1;j<rects.length;j++)if(rects[i].poly&&rects[j].poly&&overlaps(rects[i].poly!,rects[j].poly!))result.push("Posible solape geométrico entre "+rects[i].row.name+" y "+rects[j].row.name+".");
    for(const item of rects)if(item.poly)for(const obstacle of project.siteObstacles){if(obstacle.xMm===null||obstacle.yMm===null||obstacle.widthMm===null||obstacle.depthMm===null||obstacle.widthMm<=0||obstacle.depthMm<=0)continue;const op=corners(obstacle.xMm,obstacle.yMm,obstacle.widthMm,obstacle.depthMm,0);if(overlaps(item.poly,op))result.push("Posible solape entre "+item.row.name+" y el obstáculo "+obstacle.name+".");}
    const mobile=project.mobileEnvelopes.map(item=>({item,poly:item.xMm!==null&&item.yMm!==null&&item.widthMm!==null&&item.widthMm>0&&item.depthMm!==null&&item.depthMm>0&&item.angleDeg!==null?corners(item.xMm,item.yMm,item.widthMm,item.depthMm,item.angleDeg):null}));
    for(const m of mobile){
      if(!m.poly){result.push(m.item.name+": posición, orientación o envolvente incompleta.");continue;}
      for(const obstacle of project.siteObstacles){
        if(obstacle.xMm===null||obstacle.yMm===null||obstacle.widthMm===null||obstacle.depthMm===null||obstacle.widthMm<=0||obstacle.depthMm<=0)continue;
        if(overlaps(m.poly,corners(obstacle.xMm,obstacle.yMm,obstacle.widthMm,obstacle.depthMm,0)))result.push("Posible solape entre "+m.item.name+" y el obstáculo "+obstacle.name+".");
      }
      if(m.item.kind==="handling_equipment")for(const rackRect of rects)if(rackRect.poly&&overlaps(m.poly,rackRect.poly))result.push("La envolvente declarada de "+m.item.name+" intersecta la huella de "+rackRect.row.name+".");
    }
    for(let i=0;i<mobile.length;i++)for(let j=i+1;j<mobile.length;j++)if(mobile[i].poly&&mobile[j].poly&&overlaps(mobile[i].poly,mobile[j].poly))result.push("Posible solape entre "+mobile[i].item.name+" y "+mobile[j].item.name+".");
    if(width===null||length===null)result.push("Límites de nave incompletos: no se comprueba el encaje respecto al perímetro.");
    return result;
  },[project,rack]);
  const addObstacle=()=>{if(!project)return;save({...project,siteObstacles:[...project.siteObstacles,{id:crypto.randomUUID(),name:"Obstáculo "+(project.siteObstacles.length+1),xMm:null,yMm:null,widthMm:null,depthMm:null}]});};
  const addEnvelope=(kind:MobileEnvelope["kind"])=>{if(!project)return;const label=kind==="load_unit"?"Unidad de carga":"Equipo de manutención";save({...project,mobileEnvelopes:[...project.mobileEnvelopes,{id:crypto.randomUUID(),name:label+" "+(project.mobileEnvelopes.filter(x=>x.kind===kind).length+1),kind,xMm:null,yMm:null,widthMm:null,depthMm:null,angleDeg:null,source:""}]});};
  if(!project||!rack)return <main className="apr-page"><div className="apr-topbar"><Link href="/proyecto-apr"><ArrowLeft size={16}/> Volver a Proyecto APR</Link><span>IMPLANTACIÓN APR · 0.5</span></div><section className="apr-panel"><h1>Implantación de nave</h1><p>{message}</p><Link href="/proyecto-apr">Abrir Proyecto APR</Link></section></main>;
  const w=project.warehouse.internalWidthMm,l=project.warehouse.internalLengthMm;
  const drawable=w!==null&&l!==null&&w>0&&l>0;
  const sx=drawable?900/w:1, sy=drawable?560/l:1;
  return <main className="apr-page">
    <div className="apr-topbar"><Link href="/proyecto-apr"><ArrowLeft size={16}/> Volver a Proyecto APR</Link><span>IMPLANTACIÓN APR · ESQUEMA 0.5.0</span></div>
    <div className="apr-heading"><div><span className="eyebrow">PLANO GENERAL / COORDENADAS EXPLÍCITAS</span><h1>Implantación de nave</h1><p>{project.project.name}. Origen de coordenadas en la esquina interior inferior izquierda; X = anchura, Y = longitud. Ángulo positivo antihorario.</p></div><div className="apr-status"><span><Save size={15}/> {message || "Edición local"}</span></div></div>
    <section className="apr-panel"><div className="apr-panel-title"><span>01</span><div><h2>Posición y huella de las alineaciones</h2><p>La huella exterior debe introducirse expresamente. No se deduce sumando luces libres de bahía ni usando el fondo del bastidor.</p></div></div>
    {rack.rows.map((row,index)=><div className="apr-subsection" key={row.id}><div className="apr-subtitle">{row.name || "Alineación "+(index+1)}</div><div className="apr-grid"><Field label="Coordenada X" unit="mm" value={row.placement.xMm} onChange={v=>updateRow(row.id,{placement:{...row.placement,xMm:v}})}/><Field label="Coordenada Y" unit="mm" value={row.placement.yMm} onChange={v=>updateRow(row.id,{placement:{...row.placement,yMm:v}})}/><Field label="Orientación" unit="°" value={row.placement.angleDeg} onChange={v=>updateRow(row.id,{placement:{...row.placement,angleDeg:v}})}/><Field label="Longitud exterior de implantación" unit="mm" value={row.footprintLengthMm} onChange={v=>updateRow(row.id,{footprintLengthMm:v})}/><Field label="Profundidad exterior de implantación" unit="mm" value={row.footprintDepthMm} onChange={v=>updateRow(row.id,{footprintDepthMm:v})}/></div></div>)}
    </section>
    <section className="apr-panel"><div className="apr-panel-title"><span>02</span><div><h2>Obstáculos y elementos fijos</h2><p>Introduzca rectángulos con posición y dimensiones conocidas. La orientación de obstáculos se mantiene paralela a los ejes de la nave en esta versión.</p></div></div>
    {project.siteObstacles.map((o,i)=><div className="apr-subsection" key={o.id}><div className="apr-subtitle">Obstáculo {i+1}<button type="button" onClick={()=>save({...project,siteObstacles:project.siteObstacles.filter(x=>x.id!==o.id)})}><Trash2 size={14}/> Eliminar</button></div><div className="apr-grid"><label className="apr-field"><span>Identificación</span><input value={o.name} onChange={e=>updateObstacle(o.id,{name:e.target.value})}/></label><Field label="X" unit="mm" value={o.xMm} onChange={v=>updateObstacle(o.id,{xMm:v})}/><Field label="Y" unit="mm" value={o.yMm} onChange={v=>updateObstacle(o.id,{yMm:v})}/><Field label="Anchura" unit="mm" value={o.widthMm} onChange={v=>updateObstacle(o.id,{widthMm:v})}/><Field label="Profundidad" unit="mm" value={o.depthMm} onChange={v=>updateObstacle(o.id,{depthMm:v})}/></div></div>)}
    <div className="apr-actions"><button type="button" onClick={addObstacle}><Plus size={15}/> Añadir obstáculo</button></div></section>
    <section className="apr-panel"><div className="apr-panel-title"><span>03</span><div><h2>Plano general</h2><p>{drawable?"Representación a escala relativa a las dimensiones interiores declaradas.":"No hay dimensiones interiores completas; se muestra la tabla de coordenadas sin inventar una escala."}</p></div></div>
    {drawable?<div style={{overflowX:"auto"}}><svg viewBox="0 0 960 620" style={{width:"100%",minWidth:620,height:"auto",background:"#fbfcfa"}} role="img" aria-label="Plano general de implantación APR"><rect x="30" y="30" width="900" height="560" fill="none" stroke="#263f37" strokeWidth="2"/>{project.siteObstacles.filter(o=>o.xMm!==null&&o.yMm!==null&&o.widthMm!==null&&o.depthMm!==null).map(o=><rect key={o.id} x={30+o.xMm!*sx} y={590-(o.yMm!+o.depthMm!)*sy} width={o.widthMm!*sx} height={o.depthMm!*sy} fill="#e9b7a5" stroke="#9b4c35" strokeWidth="1.5"><title>{o.name}</title></rect>)}{rack.rows.map(row=>{if(row.placement.xMm===null||row.placement.yMm===null||row.placement.angleDeg===null||row.footprintLengthMm===null||row.footprintDepthMm===null)return null;const pts=corners(row.placement.xMm,row.placement.yMm,row.footprintLengthMm,row.footprintDepthMm,row.placement.angleDeg).map(([x,y])=>(30+x*sx)+","+(590-y*sy)).join(" ");return <polygon key={row.id} points={pts} fill="#c6d9d0" stroke="#31594e" strokeWidth="2"><title>{row.name}</title></polygon>;})}</svg></div>:<p className="apr-help">Complete anchura y longitud interior de nave para habilitar la representación proporcional.</p>}
    </section>
    <section className="apr-review"><div><span className="eyebrow">CONTROL GEOMÉTRICO PRELIMINAR</span><h2>Incidencias detectadas</h2><p>Solo se evalúan las huellas exteriores introducidas explícitamente.</p></div>{checks.length?<ul>{checks.map((x,i)=><li key={i}><AlertTriangle size={15}/>{x}</li>)}</ul>:<p>No se detectan solapes en las geometrías completas disponibles. La ausencia de avisos no acredita pasillos, holguras, tolerancias ni seguridad de uso.</p>}<div className="apr-review-foot"><b>{checks.length?"REVISAR / DATOS INCOMPLETOS":"SIN SOLAPES DETECTADOS EN EL ALCANCE EVALUADO"}</b><span>No se aplican holguras normativas ni tolerancias; UNE-EN 15620 primaria sigue pendiente en la biblioteca.</span></div></section>
  </main>;
}

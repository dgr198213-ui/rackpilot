import type { CSSProperties } from "react";

type FrameBay = { id: string; name: string; clearWidthMm: number | null };
type FrameRow = { id: string; name: string; bays: FrameBay[] };
type FrameLevel = { id: string; elevationMm: number | null };
type FrameComponent = {
  id: string; category: string; code: string; description: string; manufacturerModel: string;
  quantity: number | null; unit: string; quantityOrigin: string; location: string;
  sourceReferenceId: string; notes: string;
};
type FrameReference = { id: string; documentTitle: string; revision: string; status: string };
export type APRFrameData = {
  rows: FrameRow[]; levels: FrameLevel[]; overallHeightMm: number | null; frameDepthMm: number | null;
  components: FrameComponent[]; technicalReferences: FrameReference[];
};

const esc = (v: string) => v.replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[c] ?? c);
const positive = (v: number | null): v is number => v !== null && Number.isFinite(v) && v > 0;
const fmt = (v: number) => new Intl.NumberFormat("es-ES", { maximumFractionDigits: 0 }).format(v);
const categoryNames: Record<string,string> = {
  frame_upright:"Puntal", frame_bracing:"Arriostramiento", beam:"Larguero", connector:"Conector",
  base_plate:"Placa base", anchor:"Anclaje", protector:"Protección", accessory:"Accesorio", other:"Otro"
};
function buildFrameSvg(data: APRFrameData) {
  const row = data.rows[0];
  if (!row) return '<p>No hay alineaciones registradas.</p>';
  const left=115, base=390, top=48, baySpan=170, depthX=75, depthY=-48;
  const widths=row.bays.map(b=>positive(b.clearWidthMm)?b.clearWidthMm:null);
  const widthsComplete=widths.every((v):v is number=>v!==null);
  const total=widthsComplete?widths.reduce((a,b)=>a+b,0):row.bays.length;
  const spans=widths.map(v=>baySpan*(widthsComplete?(v as number)/total:1/row.bays.length));
  const elevations=data.levels.map(l=>l.elevationMm);
  const levelsComplete=elevations.length>0&&elevations.every((v):v is number=>positive(v));
  const maxLevel=levelsComplete?Math.max(...elevations):0;
  const heightKnown=positive(data.overallHeightMm)&&levelsComplete&&data.overallHeightMm>maxLevel;
  const scaleY=heightKnown?(base-top)/(data.overallHeightMm as number):1;
  const frameTop=heightKnown?top:base-270;
  const yAt=(level:FrameLevel,index:number)=>heightKnown?base-(level.elevationMm as number)*scaleY:base-((index+1)/(data.levels.length+1))*270;
  let frontX=left;
  const frontPosts:number[]=[left];
  spans.forEach(w=>{frontX+=w;frontPosts.push(frontX);});
  const backPosts=frontPosts.map(x=>x+depthX);
  const postLines=frontPosts.map(x=>`<line x1="${x}" y1="${frameTop}" x2="${x}" y2="${base}" class="post"/>`).join("")+
    backPosts.map(x=>`<line x1="${x}" y1="${frameTop+depthY}" x2="${x}" y2="${base+depthY}" class="post-back"/>`).join("");
  const topDepth=frontPosts.map((x,i)=>`<line x1="${x}" y1="${frameTop}" x2="${backPosts[i]}" y2="${frameTop+depthY}" class="depth"/>`).join("");
  let x=left;
  const bayLabels=row.bays.map((bay,i)=>{const center=x+spans[i]/2;const label=`<text x="${center}" y="417" text-anchor="middle" class="small">${esc(bay.name||`Bahía ${i+1}`)}</text>`;x+=spans[i];return label;}).join("");
  const beams=data.levels.map((level,i)=>{
    const y=yAt(level,i), yBack=y+depthY;
    const front=frontPosts.slice(0,-1).map((px,j)=>`<line x1="${px}" y1="${y}" x2="${frontPosts[j+1]}" y2="${y}" class="beam"/>`).join("");
    const back=backPosts.slice(0,-1).map((px,j)=>`<line x1="${px}" y1="${yBack}" x2="${backPosts[j+1]}" y2="${yBack}" class="beam-back"/>`).join("");
    const ties=frontPosts.map((px,j)=>`<line x1="${px}" y1="${y}" x2="${backPosts[j]}" y2="${yBack}" class="depth"/>`).join("");
    return front+back+ties+`<text x="${backPosts[backPosts.length-1]+10}" y="${yBack+4}" class="small">${level.elevationMm!==null?`N${i+1} · ${fmt(level.elevationMm)} mm`:`Nivel ${i+1} · cota pendiente`}</text>`;
  }).join("");
  const bracingCount=data.components.filter(c=>c.category==="frame_bracing").length;
  const widthNote=widthsComplete?"Anchuras de bahía proporcionales a luces declaradas":"Bahías con anchura gráfica uniforme: falta una o más luces reales";
  const heightNote=heightKnown?`Escala vertical según altura declarada ${fmt(data.overallHeightMm as number)} mm`:"Altura esquemática: faltan cotas completas o altura total";
  const depthNote=positive(data.frameDepthMm)?`Fondo registrado: ${fmt(data.frameDepthMm)} mm (proyección ilustrativa, no a escala)`:"Fondo real pendiente; proyección ilustrativa";
  return `<svg width="100%" viewBox="0 0 1000 465" role="img" aria-label="Bastidor APR tridimensional esquemático" xmlns="http://www.w3.org/2000/svg"><style>text{font-family:Arial,sans-serif;fill:#253a33}.post{stroke:#31594e;stroke-width:7}.post-back{stroke:#789087;stroke-width:6;stroke-dasharray:7 3}.beam{stroke:#a36b32;stroke-width:7}.beam-back{stroke:#c49a69;stroke-width:5}.depth{stroke:#71857c;stroke-width:2}.small{font-size:11px;fill:#53665e}.legend{font-size:12px;font-weight:bold}</style><text x="28" y="24" class="legend">${esc(row.name)} · esquema isométrico de una alineación</text><line x1="70" y1="${base}" x2="840" y2="${base}" class="depth"/>${topDepth}${postLines}${beams}${bayLabels}<text x="30" y="445" class="small">${esc(widthNote)} · ${esc(heightNote)} · ${esc(depthNote)}</text><text x="30" y="461" class="small">${bracingCount?bracingCount+` registro(s) de arriostramiento en despiece; posición no definida, no dibujado`:"Arriostramientos no representados: no hay posición geométrica documentada"}</text></svg>`;
}
export function buildAPRPrintFrame(data: APRFrameData) {
  const componentRows=data.components.length?data.components.map(c=>{
    const ref=data.technicalReferences.find(r=>r.id===c.sourceReferenceId);
    return `<tr><td>${esc(categoryNames[c.category]||c.category)}</td><td>${esc(c.code||"Pendiente")}</td><td>${esc(c.description||"Pendiente")}</td><td>${c.quantity===null?"Pendiente":fmt(c.quantity)+" "+esc(c.unit)}</td><td>${c.quantityOrigin==="estimated"?"Estimación":"Manual"}</td><td>${esc(c.location||"Ubicación pendiente")}</td><td>${esc(ref?ref.documentTitle+" · "+ref.revision+" · "+ref.status:"Sin referencia vinculada")}</td></tr>`;
  }).join(""):"<tr><td colspan='7'>No hay componentes registrados.</td></tr>";
  const elevations=data.rows.map(row=>buildFrameSvg({...data,rows:[row]})).join("");
  return `<section class="apr-frame-print"><h2>Bastidor y correspondencia con el despiece</h2>${elevations}<p>Vista esquemática: no define secciones, uniones, diagonales ni detalles de anclaje. La profundidad y la escala se indican según los datos disponibles.</p><table><thead><tr><th>Tipo</th><th>Código</th><th>Descripción</th><th>Cantidad</th><th>Origen</th><th>Ubicación</th><th>Documento asociado</th></tr></thead><tbody>${componentRows}</tbody></table></section>`;
}
export default function APRFrameView({ data }: { data: APRFrameData }) {
  const card:CSSProperties={border:"1px solid #dce5df",borderRadius:10,padding:14,marginTop:12,background:"#fff",overflowX:"auto"};
  const status=(c:FrameComponent)=>{const ref=data.technicalReferences.find(r=>r.id===c.sourceReferenceId);return ref?`Documento asociado · ${ref.status}`:c.code&&c.manufacturerModel?"Identificado sin fuente vinculada":"Pendiente de identificación";};
  return <section className="apr-frame-view" aria-label="Bastidor APR y despiece vinculado">
    <h3>Vista tridimensional esquemática del bastidor</h3>
    {data.rows.map(row=><div key={row.id} style={card} dangerouslySetInnerHTML={{__html:buildFrameSvg({...data,rows:[row]})}}/>)}
    <p style={{fontSize:12,color:"#596b63",lineHeight:1.5}}>La vista representa puntales, largueros, niveles y profundidad como geometría conceptual. No representa secciones comerciales ni uniones. La profundidad dibujada es ilustrativa cuando no existe una medida declarada.</p>
    <div style={card}><h4 style={{margin:"0 0 10px"}}>Correspondencia con el despiece</h4>
      {data.components.length===0?<p>No hay componentes registrados. Añada o genere el despiece para relacionarlo con la vista.</p>:data.components.map((c,index)=><div key={c.id} style={{borderTop:index?"1px solid #e6ece8":0,padding:"9px 0",display:"grid",gridTemplateColumns:"minmax(0,1fr) auto",gap:8}}>
        <div><b>{categoryNames[c.category]||c.category} · {c.description||"Descripción pendiente"}</b><div style={{fontSize:12,color:"#596b63"}}>{c.code||"Código pendiente"} · {c.manufacturerModel||"Modelo pendiente"} · {c.location||"Ubicación pendiente"}</div><div style={{fontSize:12,color:"#596b63"}}>{c.quantity===null?"Cantidad pendiente":`${c.quantity} ${c.unit}`} · {c.quantityOrigin==="estimated"?"Estimación geométrica":"Cantidad manual"}</div></div>
        <span style={{fontSize:11,alignSelf:"center",padding:"4px 7px",borderRadius:5,background:c.sourceReferenceId&&data.technicalReferences.some(r=>r.id===c.sourceReferenceId)?"#e9f2ec":"#f3f0e9",color:"#43564d"}}>{status(c)}</span>
      </div>)}
    </div>
    <p style={{fontSize:12,color:"#596b63"}}>Un componente con documento asociado mantiene el vínculo a la referencia registrada. «Documento asociado» solo indica que existe un vínculo documental registrado; su estado puede seguir pendiente y no implica validación independiente de datos o capacidades.</p>
  </section>;
}

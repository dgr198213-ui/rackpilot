import { useEffect, useMemo, useState } from "react";
import type { ComponentProps, ReactNode } from "react";
import { useLocation } from "wouter";
import APRWorkspace from "./APRWorkspace";
import APRImplantation from "./APRImplantation";
import ManufacturerCatalog from "./ManufacturerCatalog";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Boxes, Check, ChevronDown, ClipboardCheck,
  Layers3, Menu, MoveRight, Ruler, ShieldCheck, SlidersHorizontal, Warehouse, X,
} from "lucide-react";

const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");
const sitePath = (href: string) => href.startsWith("/") ? `${basePath}${href}` : href;

const routes = [
  ["Tipos de racks", "/tipos-de-racks"],
  ["Calculadora", "/calculadora"],
  ["Proyecto APR", "/proyecto-apr"],
  ["Implantación", "/implantacion-apr"],
  ["Catálogo técnico", "/catalogo"],
  ["Layouts", "/layouts"],
  ["Capacidad y tamaños", "/capacidad-de-carga"],
  ["Software", "/software-diseno-almacenes"],
] as const;
const descriptions: Record<string, { title: string; description: string }> = {
  "/": { title: "RackPilot | Diseño inteligente de racks y almacenes", description: "Explore tipos de racks, calcule posiciones de palés y planee layouts de almacén. Herramientas y guías prácticas para diseñar con más claridad." },
  "/proyecto-apr": { title: "Proyecto APR | RackPilot", description: "Espacio local para estructurar proyectos de paletización convencional, guardar datos y exportar JSON." },
  "/implantacion-apr": { title: "Implantación de nave APR | RackPilot", description: "Posicione alineaciones APR con coordenadas explícitas, registre obstáculos y revise solapes geométricos preliminares." },
  "/catalogo": { title: "Catálogo de fabricantes y documentación | RackPilot", description: "Directorio de fabricantes de sistemas de almacenaje y referencias documentales técnicas." },
  "/calculadora": { title: "Calculadora de racks y posiciones de pallet | RackPilot", description: "Estime posiciones de pallet según las dimensiones del almacén, altura, tipo de rack y carretilla elevadora. Una primera referencia para planear layouts." },
  "/tipos-de-racks": { title: "Tipos de racks para almacén: guía práctica | RackPilot", description: "Compare rack selectivo, drive-in, push-back, pallet flow y cantilever: cómo funcionan, cuándo considerarlos y qué validar en el diseño." },
  "/capacidad-de-carga": { title: "Tamaños, especificaciones y capacidad de racks | RackPilot", description: "Guía de tamaños de racks para palés, especificaciones y capacidad de carga. Aprende qué datos revisar con el fabricante antes de diseñar." },
  "/layouts": { title: "Layouts de racks para almacenes: ejemplos | RackPilot", description: "Explore ejemplos ilustrativos de layout de racks de almacén y los factores de flujo, pasillos y acceso que conviene resolver antes del montaje." },
  "/software-diseno-almacenes": { title: "Software de diseño y layout de almacenes | RackPilot", description: "Qué evaluar en un warehouse design software: diseño de racks, layout de almacén, optimización, cálculo de posiciones y documentación." },
};

function usePageMeta(path: string) {
  useEffect(() => {
    const meta = descriptions[path] || descriptions["/"];
    document.title = meta.title;
    let description = document.querySelector('meta[name="description"]');
    if (!description) { description = document.createElement("meta"); description.setAttribute("name", "description"); document.head.appendChild(description); }
    description.setAttribute("content", meta.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", meta.title);
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute("content", meta.description);
  }, [path]);
}

function SiteLink({ href, children, onClick, target, ...props }: ComponentProps<"a"> & { href: string }) {
  const [, navigate] = useLocation();
  const handleClick: NonNullable<ComponentProps<"a">["onClick"]> = (event) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      (target && target !== "_self")
    ) return;
    event.preventDefault();
    navigate(href);
  };
  return <a href={sitePath(href)} target={target} onClick={handleClick} {...props}>{children}</a>;
}
function Brand() {
  return <SiteLink className="brand" href="/" aria-label="RackPilot, inicio"><span className="brand-mark"><span /><span /><i /></span><span>rackpilot<span className="brand-period">.</span></span></SiteLink>;
}
function Header({ current }: { current: string }) {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="nav-wrap"><Brand /><nav className={open ? "nav-links open" : "nav-links"} aria-label="Navegación principal">
    {routes.map(([label, href]) => <SiteLink key={href} className={current === href ? "active" : ""} href={href} onClick={() => setOpen(false)}>{label}</SiteLink>)}
  </nav><SiteLink className="nav-cta" href="/calculadora">Probar la calculadora <ArrowUpRight size={15}/></SiteLink>
  <button className="menu-toggle" aria-label={open ? "Cerrar menú" : "Abrir menú"} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></div></header>;
}
function Footer() {
  return <footer className="footer"><div className="container footer-top"><div className="footer-brand"><Brand/><p>Una mejor distribución empieza con un buen plano.</p></div><div className="footer-links"><div><b>Explorar</b><SiteLink href="/tipos-de-racks">Tipos de racks</SiteLink><SiteLink href="/layouts">Layouts de almacén</SiteLink><SiteLink href="/software-diseno-almacenes">Software de diseño</SiteLink></div><div><b>Herramientas</b><SiteLink href="/calculadora">Calculadora de racks</SiteLink><SiteLink href="/capacidad-de-carga">Capacidad y especificaciones</SiteLink></div></div></div><div className="container footer-bottom"><span>© 2026 RackPilot. Herramientas para planear mejor.</span><span>Las estimaciones no sustituyen la validación de ingeniería.</span></div></footer>;
}
function ButtonLink({ href, children, secondary = false }: { href: string; children: ReactNode; secondary?: boolean }) {
  return <SiteLink className={secondary ? "button button-secondary" : "button"} href={href}>{children}<ArrowRight size={17}/></SiteLink>;
}
function SectionHeading({ kicker, title, text }: { kicker: string; title: string; text?: string }) {
  return <div className="section-heading"><span className="eyebrow">{kicker}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}
function RackMark() {
  return <svg className="rack-mark" viewBox="0 0 560 300" role="img" aria-label="Esquema conceptual de filas de racks en un almacén"><defs><pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#d2d7cd"/></pattern></defs><rect x="16" y="12" width="528" height="274" rx="15" fill="url(#dots)"/><path d="M72 56h395M72 105h395M72 154h395M72 203h395M72 252h395" stroke="#d6d9d2" strokeDasharray="5 6"/><g fill="#f8f5ee" stroke="#26443f" strokeWidth="3"><rect x="91" y="49" width="28" height="215" rx="3"/><rect x="166" y="49" width="28" height="215" rx="3"/><rect x="241" y="49" width="28" height="215" rx="3"/><rect x="316" y="49" width="28" height="215" rx="3"/><rect x="391" y="49" width="28" height="215" rx="3"/></g><g stroke="#ee7043" strokeWidth="5"><path d="M87 95h36M87 151h36M162 95h36M162 151h36M237 95h36M237 151h36M312 95h36M312 151h36M387 95h36M387 151h36"/></g><g fill="#edae79"><rect x="94" y="66" width="22" height="24" rx="2"/><rect x="169" y="66" width="22" height="24" rx="2"/><rect x="244" y="66" width="22" height="24" rx="2"/><rect x="319" y="66" width="22" height="24" rx="2"/><rect x="394" y="66" width="22" height="24" rx="2"/><rect x="94" y="120" width="22" height="25" rx="2"/><rect x="169" y="120" width="22" height="25" rx="2"/><rect x="244" y="120" width="22" height="25" rx="2"/><rect x="319" y="120" width="22" height="25" rx="2"/><rect x="394" y="120" width="22" height="25" rx="2"/></g><g fontFamily="monospace" fontSize="10" fill="#747a70"><text x="32" y="78">A—01</text><text x="32" y="132">A—02</text><text x="32" y="187">B—01</text><text x="32" y="241">B—02</text></g><path d="M476 63v187" stroke="#ee7043" strokeWidth="2"/><path d="m470 72 6-9 6 9m-12 170 6 9 6-9" fill="none" stroke="#ee7043" strokeWidth="2"/><text x="486" y="156" fontFamily="monospace" fontSize="11" fill="#6c7169" transform="rotate(90 486 156)">PASILLO PRINCIPAL</text></svg>;
}
function HomePage() {
  return <><main>
    <section className="hero container"><div className="hero-copy"><span className="eyebrow"><i className="pulse-dot"/> DISEÑO DE RACKS, SIN VUELTAS</span><h1>Cada metro cuenta.<br/><em>Cada posición</em> también.</h1><p className="hero-lede">Pase de las dimensiones de su almacén a una primera idea de layout. Explore sistemas de rack y estime posiciones de pallet en minutos.</p><div className="hero-actions"><ButtonLink href="/calculadora">Calcular posiciones</ButtonLink><ButtonLink href="/tipos-de-racks" secondary>Explorar tipos de rack</ButtonLink></div><div className="hero-note"><ShieldCheck size={16}/> Estimaciones preliminares. Diseñado para iniciar una conversación técnica.</div></div>
      <div className="hero-visual"><div className="hero-image-frame"><img src={`${import.meta.env.BASE_URL}warehouse-hero.svg`} alt="Visualización conceptual de un almacén con filas de racks para pallets"/><div className="visual-overlay"><span className="overlay-label"><span className="overlay-dot"/> VISTA DE LAYOUT</span><span className="overlay-scale">30.0 m <i/> 60.0 m</span></div></div><div className="hero-stamp"><div className="stamp-icon"><Ruler size={18}/></div><div><b>De plano a posibilidad</b><span>Empiece con sus medidas</span></div><ArrowUpRight size={16}/></div><span className="hero-index">01 / 05 — PLANEAR</span></div>
    </section>
    <section className="proof-strip"><div className="container proof-inner"><span>PARA QUIENES DISEÑAN Y EQUIPAN ALMACENES</span><div><b>Distribuidores</b><i/><b>Instaladores</b><i/><b>Operaciones</b><i/><b>Planificación</b></div></div></section>
    <section className="section container intro-section"><SectionHeading kicker="UN BUEN LAYOUT EMPIEZA CON DATOS CLAROS" title="Diseñe primero.\nCotice con más contexto." text="RackPilot reúne herramientas prácticas para explorar tamaños de racks, capacidad y distribución del almacén antes de pasar al plano definitivo."/><div className="intro-art"><RackMark/><div className="art-tag"><span>01</span> PLANTA ESQUEMÁTICA</div></div></section>
    <section className="section tools-section"><div className="container"><SectionHeading kicker="UN PUNTO DE PARTIDA PARA SU PROYECTO" title="Una pregunta técnica,\nuna herramienta para avanzar."/><div className="tool-grid"><SiteLink className="tool-card tool-card-featured" href="/calculadora"><div className="tool-card-top"><span>01 / CALCULAR</span><span className="tool-icon"><Ruler/></span></div><div className="tool-card-bottom"><h3>¿Cuántas posiciones caben?</h3><p>Pruebe dimensiones, alturas, rack y montacargas con una calculadora preliminar de posiciones de pallet.</p><span className="card-link">Abrir calculadora <ArrowRight size={16}/></span></div></SiteLink><SiteLink className="tool-card" href="/tipos-de-racks"><div className="tool-card-top"><span>02 / COMPARAR</span><span className="tool-icon"><Layers3/></span></div><div className="tool-card-bottom"><h3>¿Qué sistema de rack elegir?</h3><p>Compare rack selectivo, drive-in, push-back, pallet flow y cantilever.</p><span className="card-link">Ver tipos de racks <ArrowRight size={16}/></span></div></SiteLink><SiteLink className="tool-card" href="/capacidad-de-carga"><div className="tool-card-top"><span>03 / VALIDAR</span><span className="tool-icon"><ShieldCheck/></span></div><div className="tool-card-bottom"><h3>¿Qué especificaciones importan?</h3><p>Revise capacidad de carga, medidas y los datos que debe confirmar con el fabricante.</p><span className="card-link">Leer la guía <ArrowRight size={16}/></span></div></SiteLink></div></div></section>
    <section className="section audience-section container"><div><span className="eyebrow">MÁS CLARIDAD EN CADA CONVERSACIÓN</span><h2>Hecho para mover<br/>el proyecto adelante.</h2><p>Las buenas decisiones de almacenamiento empiezan por entender el espacio, la carga y la operación.</p></div><div className="audience-list"><div><span>01</span><div><h3>Para distribuidores e instaladores</h3><p>Explique opciones de layout con una conversación visual y ordenada.</p></div><ArrowUpRight/></div><div><span>02</span><div><h3>Para fabricantes de racks</h3><p>Conecte el tipo de producto con el uso, las medidas y la operación.</p></div><ArrowUpRight/></div><div><span>03</span><div><h3>Para operaciones de almacén</h3><p>Empiece a explorar capacidad, pasillos y densidad de almacenamiento.</p></div><ArrowUpRight/></div></div></section>
    <section className="section layouts-band"><div className="container layout-band-inner"><div><span className="eyebrow">LA DISTRIBUCIÓN LO CAMBIA TODO</span><h2>Un layout de almacén<br/>no es solo una cuadrícula.</h2><p>Considere flujo, accesos, pasillos y restricciones del edificio antes de decidir cómo ubicar sus racks.</p><ButtonLink href="/layouts" secondary>Ver ejemplos de layout</ButtonLink></div><div className="layout-board"><RackMark/><span className="board-caption"><i/> CROQUIS ILUSTRATIVO <span>ESCALA CONCEPTUAL</span></span></div></div></section>
    <section className="section container compare-section"><div className="compare-copy"><span className="eyebrow">TECNOLOGÍA QUE ACOMPAÑA EL DISEÑO</span><h2>El software correcto<br/>hace visible el siguiente paso.</h2><p>Desde una hoja de cálculo hasta un warehouse design software especializado, conozca las funciones que ayudan a pasar del plano a un layout de racks que su equipo pueda revisar.</p><ButtonLink href="/software-diseno-almacenes" secondary>Qué evaluar en software</ButtonLink></div><div className="compare-tiles"><div className="compare-tile"><span>01</span><b>Diseño de layout</b><ArrowUpRight/></div><div className="compare-tile"><span>02</span><b>Cálculo de posiciones</b><ArrowUpRight/></div><div className="compare-tile"><span>03</span><b>Especificaciones claras</b><ArrowUpRight/></div><div className="compare-quote">“La herramienta debe ajustarse a la complejidad de su operación.”</div></div></section>
    <section className="faq-section"><div className="container faq-inner"><div><span className="eyebrow">PREGUNTAS FRECUENTES</span><h2>Antes de dibujar<br/>el primer rack.</h2></div><div className="faq-list"><details><summary>¿Para qué sirve una calculadora de racks?<ChevronDown/></summary><p>Para tener una primera estimación de posiciones a partir de dimensiones y supuestos simples. No sustituye un layout de ingeniería ni la validación de capacidad del fabricante.</p></details><details><summary>¿Qué tipos de rack puedo comparar?<ChevronDown/></summary><p>Esta guía aborda los sistemas selectivo, drive-in, push-back, pallet flow y cantilever, entre otros. La selección depende de la rotación, variedad de SKU, carga y método de operación.</p></details><details><summary>¿Cómo se verifica la capacidad de carga?<ChevronDown/></summary><p>Consulte las placas, tablas y documentación del fabricante para la configuración exacta. Vigas, marcos, anclajes, losa y condiciones de uso influyen en el diseño.</p></details></div></div></section>
    <section className="final-cta container"><div className="cta-mark"><Warehouse/></div><div><span className="eyebrow">SU ALMACÉN, SU SIGUIENTE PASO</span><h2>Empiece con las medidas<br/>que ya tiene.</h2></div><ButtonLink href="/calculadora">Probar la calculadora</ButtonLink></section>
  </main></>;
}

const systemData = [
  { id: "selectivo", name: "Selectivo", eng: "Pallet selective", fit: "Variedad de SKU y acceso directo", description: "Cada posición se accede desde el pasillo. Un punto de partida flexible cuando importan el acceso individual a cada pallet y una amplia variedad de productos.", icon: "▤", color: "orange" },
  { id: "drivein", name: "Drive-in", eng: "Drive-in", fit: "Alta densidad y lotes homogéneos", description: "El montacargas ingresa por los carriles para depositar o extraer pallets. Se suele valorar para muchas unidades del mismo producto y selectividad más baja.", icon: "▥", color: "green" },
  { id: "pushback", name: "Push-back", eng: "Push-back", fit: "Varios pallets por SKU y acceso por frente", description: "Los pallets se almacenan en carros o rodillos dentro de canales inclinados. Confirme profundidad, carga, secuencia de producto y diseño específico del sistema.", icon: "⇥", color: "sage" },
  { id: "flow", name: "Pallet flow", eng: "Pallet flow", fit: "Rotación FIFO y flujo controlado", description: "Los pallets se desplazan por rodillos desde la carga hacia el frente de picking. Adecuado para operaciones que buscan una secuencia FIFO, con diseño de control específico.", icon: "⇢", color: "orange" },
  { id: "cantilever", name: "Cantilever", eng: "Cantilever", fit: "Cargas largas o de forma irregular", description: "Brazos en voladizo permiten almacenar perfiles, tuberías y otros materiales largos. El dimensionamiento requiere considerar carga y geometría real.", icon: "⊢", color: "green" },
];
function SystemsPage() {
  return <main className="subpage container"><div className="page-hero"><div><span className="eyebrow">GUÍA DE SISTEMAS / 01</span><h1>Tipos de racks<br/><em>para cada operación.</em></h1><p>Entienda cómo cambia el acceso, la densidad y el flujo entre los principales sistemas de almacenamiento de pallets.</p></div><div className="page-hero-visual"><RackMark/><span>SISTEMAS DE ALMACENAMIENTO · VISTA CONCEPTUAL</span></div></div><div className="page-intro-row"><span>01 — 05</span><p>No existe un tipo de rack universal. La decisión empieza por el inventario, la rotación, los equipos y las restricciones del edificio.</p></div><div className="system-list">{systemData.map((s, i) => <article className="system-row" key={s.id}><div className={`system-symbol ${s.color}`}>{s.icon}</div><span className="system-number">0{i + 1}</span><div className="system-main"><span className="eyebrow">{s.eng.toUpperCase()}</span><h2>Rack {s.name}</h2><p>{s.description}</p></div><div className="system-fit"><span>CONSIDÉRELO PARA</span><b>{s.fit}</b><SiteLink href="/calculadora">Estimar posiciones <ArrowRight size={15}/></SiteLink></div></article>)}</div><div className="notice-card"><ShieldCheck/><div><b>La selección del sistema también es una decisión de seguridad.</b><p>Confirme las cargas, el equipo de manejo, holguras, protección y anclaje con el fabricante y el responsable técnico del proyecto.</p></div></div><div className="page-next"><span>HERRAMIENTA RELACIONADA</span><SiteLink href="/calculadora">Calcule una primera estimación de posiciones <ArrowRight/></SiteLink></div></main>;
}

const aisles: Record<string, number> = { "Contrabalanceado": 3.6, "Reach / retráctil": 2.9, "Pasillo muy angosto (VNA)": 1.9 };
const rackProfiles: Record<string, { depth: number; positions: number; label: string }> = {
  "Rack selectivo": { depth: 2.4, positions: 4, label: "doble fila, dos frentes de acceso" },
  "Drive-in": { depth: 6.2, positions: 8, label: "canales profundos, densidad alta y acceso selectivo menor" },
  "Push-back": { depth: 5.1, positions: 6, label: "canales por frente, profundidad ilustrativa" },
  "Pallet flow": { depth: 5.3, positions: 4, label: "flujo por gravedad, validar carriles y frenado" },
  "Cantilever": { depth: 3.8, positions: 2, label: "brazos, no posiciones estándar de pallet" },
};
function CalculatorPage() {
  const [width, setWidth] = useState(30); const [length, setLength] = useState(60); const [height, setHeight] = useState(9);
  const [system, setSystem] = useState("Rack selectivo"); const [truck, setTruck] = useState("Reach / retráctil");
  const result = useMemo(() => {
    const w = Math.max(5, Number(width) || 5), l = Math.max(5, Number(length) || 5), h = Math.max(3, Number(height) || 3);
    const profile = rackProfiles[system]; const aisle = aisles[truck];
    const rackLines = Math.max(1, Math.floor((w - 1.2) / (profile.depth + aisle)));
    const bays = Math.max(1, Math.floor((l - 1.2) / 2.7));
    const levels = Math.max(1, Math.floor((h - 1.2) / 1.55));
    const positions = rackLines * bays * levels * profile.positions;
    return { rackLines, bays, levels, positions, aisle, profile };
  }, [width, length, height, system, truck]);
  return <main className="subpage container"><div className="page-hero calc-hero"><div><span className="eyebrow">HERRAMIENTA / ESTIMADOR 01</span><h1>Una primera cifra.<br/><em>Mejor contexto.</em></h1><p>Pruebe el tamaño de almacén, sistema de rack y montacargas. La estimación se actualiza al cambiar los datos.</p></div><div className="calc-side-note"><span className="calc-side-icon"><SlidersHorizontal/></span><b>Sin registro.<br/>Sin datos guardados.</b><span>Solo se calcula en esta página.</span></div></div>
    <div className="calculator-layout"><section className="calculator-form"><div className="form-title"><span>01 / CONFIGURE EL ESPACIO</span><span className="live-badge"><i/> EN VIVO</span></div><p className="form-desc">Introduzca medidas interiores aproximadas del edificio.</p><div className="field-grid"><label>Ancho del edificio <span>metros</span><div className="input-with-unit"><input type="number" min="5" step="1" value={width} onChange={e=>setWidth(Number(e.target.value))} aria-label="Ancho del edificio en metros"/><b>m</b></div></label><label>Largo del edificio <span>metros</span><div className="input-with-unit"><input type="number" min="5" step="1" value={length} onChange={e=>setLength(Number(e.target.value))} aria-label="Largo del edificio en metros"/><b>m</b></div></label><label>Altura libre <span>metros</span><div className="input-with-unit"><input type="number" min="3" step="0.5" value={height} onChange={e=>setHeight(Number(e.target.value))} aria-label="Altura libre en metros"/><b>m</b></div></label><label>Sistema de rack <span>seleccione</span><select value={system} onChange={e=>setSystem(e.target.value)}>{Object.keys(rackProfiles).map(x=><option key={x}>{x}</option>)}</select></label><label className="full-field">Tipo de montacargas <span>el pasillo requerido cambia según el equipo</span><select value={truck} onChange={e=>setTruck(e.target.value)}>{Object.keys(aisles).map(x=><option key={x}>{x}</option>)}</select></label></div><div className="form-footnote"><Ruler size={17}/><p>Se supone un módulo de rack con pasillo de operación. No se descuentan oficinas, columnas, muelles, preparación ni zonas de seguridad.</p></div></section>
    <section className="result-card"><div className="result-header"><span>02 / RESULTADO PRELIMINAR</span><span className="result-icon"><Boxes/></span></div><div className="result-value"><strong>{result.positions.toLocaleString("es-MX")}</strong><span>posiciones estimadas de pallet</span></div><div className="result-divider"/><div className="result-breakdown"><div><span>Filas / módulos aproximados</span><b>{result.rackLines}</b></div><div><span>Bahías por fila</span><b>{result.bays}</b></div><div><span>Niveles estimados</span><b>{result.levels}</b></div><div><span>Pasillo de referencia</span><b>{result.aisle.toFixed(1)} m</b></div></div><div className="result-formula"><span>SUPUESTOS DE CÁLCULO</span><p>{result.profile.label}; bahías conceptuales de 2.7 m; niveles derivados de la altura libre. La geometría real y la capacidad requieren planos y datos del fabricante.</p></div><div className="result-warning"><ShieldCheck size={18}/><p><b>No es un cálculo estructural.</b> Valide layout, holguras, capacidad y anclajes con un profesional competente.</p></div><button className="reset-button" onClick={()=>{setWidth(30);setLength(60);setHeight(9);setSystem("Rack selectivo");setTruck("Reach / retráctil");}}>Restablecer ejemplo <ArrowDown size={15}/></button></section></div>
    <div className="calculator-related"><span>¿QUIERE ENTENDER LOS SUPUESTOS?</span><SiteLink href="/capacidad-de-carga">Revise tamaños, especificaciones y capacidad de carga <ArrowRight/></SiteLink><SiteLink href="/tipos-de-racks">Compare sistemas de rack <ArrowRight/></SiteLink></div>
  </main>;
}

function CapacityPage() {
  const rows = [["Rack selectivo", "Carga por nivel y por bahía", "Ficha de viga, longitud del tramo y separación"], ["Drive-in", "Carga admisible del sistema/canal", "Profundidad, secuencia, estructura y carriles"], ["Push-back", "Carga por carro, nivel y canal", "Configuración, carros, rodillos y profundidades"], ["Pallet flow", "Carga por carril y nivel", "Rodillos, pendiente, control y carga dinámica"], ["Cantilever", "Carga por brazo, columna y conjunto", "Longitud del brazo, separación y centro de carga"]];
  return <main className="subpage container"><div className="page-hero"><div><span className="eyebrow">GUÍA TÉCNICA / 02</span><h1>Tamaños y capacidad.<br/><em>Revise cada dato.</em></h1><p>Las dimensiones y capacidades de un rack para pallets no son universales. Esta guía organiza qué especificaciones consultar antes de diseñar.</p></div><div className="capacity-visual"><div className="capacity-label">FICHA TÉCNICA<br/><b>CONFIGURACIÓN EXACTA</b></div><RackMark/><div className="capacity-dim">CARGA · VANO · ANCLAJE</div></div></div>
    <section className="content-section"><div className="content-heading"><span>01 — DIMENSIONES</span><h2>Tamaños de pallet rack:<br/>qué significa “medida”.</h2></div><div className="content-copy"><p>Al buscar pallet rack sizes o especificaciones de racks para pallets, separe la medida del edificio de la geometría del sistema. No hay una sola dimensión estándar que funcione para todas las marcas, cargas o métodos de operación.</p><div className="spec-grid">{[["A", "Ancho de bahía", "Determina el claro entre marcos y debe responder al pallet, la carga y las holguras."], ["B", "Profundidad de marco", "Se define según la carga, la orientación y los márgenes de seguridad especificados."], ["C", "Altura de nivel", "Considere altura de unidad de carga, viga, techo, rociadores y equipo."], ["D", "Ancho de pasillo", "Depende del montacargas, giro, carga y condición de operación real."]].map(([n,t,d])=><div className="spec-item" key={n}><span>{n}</span><div><b>{t}</b><p>{d}</p></div></div>)}</div><p>Registre siempre unidades, tipo de pallet y carga completa. Si cambia el equipo, la estructura o el fabricante, confirme de nuevo las dimensiones útiles y la compatibilidad.</p></div></section>
    <section className="load-table-section"><div className="content-heading"><span>02 — CAPACIDAD</span><h2>La capacidad de carga<br/>se valida por configuración.</h2></div><div className="load-table-wrap"><table><thead><tr><th>Sistema</th><th>Dato que consultar</th><th>Variables de la especificación</th></tr></thead><tbody>{rows.map(r=><tr key={r[0]}>{r.map(c=><td key={c}>{c}</td>)}</tr>)}</tbody></table></div><div className="table-note"><ShieldCheck/><p>Una tabla de capacidad de carga de pallet racking solo aplica a la configuración y condiciones que indica el fabricante. No use cifras de ejemplo como límite de diseño.</p></div></section>
    <section className="content-section"><div className="content-heading"><span>03 — LISTA DE REVISIÓN</span><h2>Antes de aprobar<br/>un rack.</h2></div><div className="content-copy check-list">{["Confirme la placa de carga y la documentación del fabricante para la configuración instalada.", "Verifique carga por pallet, por nivel, por bahía y por marco: no son la misma cifra.", "Incluya anclajes, losa, arriostramiento, sismicidad aplicable y protección contra impactos.", "Asegure que la carga se coloque dentro de los límites y condiciones del diseño.", "Pida revisión a una persona competente y actualice el plano si cambia la operación."].map((x,i)=><div key={x}><span>0{i+1}</span><p>{x}</p><Check/></div>)}</div></section><div className="notice-card"><ShieldCheck/><div><b>Seguridad primero.</b><p>RackPilot no certifica estructuras, cargas ni instalaciones. La capacidad debe confirmarse con los documentos del fabricante y la revisión técnica que corresponda a su proyecto.</p></div></div>
  </main>;
}

const layoutExamples = [
  { title: "Acceso directo", type: "RACK SELECTIVO", text: "Diseño conceptual para múltiples referencias y acceso individual a cada pallet.", rows: 5, color: "orange", meta: "VARIEDAD DE SKU · ACCESO" },
  { title: "Mayor densidad", type: "DRIVE-IN", text: "Carriles ilustrativos para lotes homogéneos. La selectividad y secuencia deben revisarse.", rows: 4, color: "green", meta: "DENSIDAD · LOTES" },
  { title: "Flujo por gravedad", type: "PALLET FLOW", text: "Esquema de operación FIFO con carga y descarga por frentes distintos.", rows: 4, color: "sage", meta: "ROTACIÓN · FIFO" },
];
function LayoutSketch({ rows, color }: { rows: number; color: string }) {
  return <svg viewBox="0 0 320 190" className={`layout-sketch ${color}`} aria-label="Esquema conceptual de layout de racks"><rect x="12" y="12" width="296" height="166" rx="9" fill="#faf8f2" stroke="#d9ddd5"/>{Array.from({length: rows}, (_, i) => <g key={i}><rect x="48" y={28+i*30} width="224" height="16" rx="3" fill="#dfe5dc" stroke="#48635b" strokeWidth="1.5"/><path d={`M52 ${35+i*30}h216`} stroke="#ee7043" strokeWidth="3"/><circle cx="60" cy={36+i*30} r="2" fill="#344f47"/><circle cx="260" cy={36+i*30} r="2" fill="#344f47"/></g>)}<path d="M28 30v122m-5-112 5-8 5 8m-10 102 5 8 5-8" fill="none" stroke="#ee7043" strokeWidth="1.5"/><text x="15" y="95" fontFamily="monospace" fontSize="8" fill="#68736c" transform="rotate(-90 15 95)">FLUJO</text><path d="M276 162h22m-8-5 8 5-8 5" fill="none" stroke="#ee7043" strokeWidth="1.6"/></svg>;
}
function LayoutsPage() {
  return <main className="subpage container"><div className="page-hero"><div><span className="eyebrow">BIBLIOTECA / EJEMPLOS</span><h1>Layouts de racks.<br/><em>Ideas para explorar.</em></h1><p>Un layout de warehouse racking empieza por la operación: variedad, rotación, equipo, flujo y límites del edificio.</p></div><div className="layout-hero-visual"><RackMark/><span>PLANTA CONCEPTUAL / NO A ESCALA</span></div></div><div className="page-intro-row"><span>GALERÍA / 03 EJEMPLOS</span><p>Estos esquemas son ilustrativos, no son planos de construcción. Adapte cada idea a la geometría y las cargas reales.</p></div><div className="layout-gallery">{layoutExamples.map((x,i)=><article className="layout-card" key={x.title}><div className="layout-card-drawing"><LayoutSketch rows={x.rows} color={x.color}/><span>0{i+1} / {x.type}</span></div><div className="layout-card-copy"><span className="eyebrow">{x.meta}</span><h2>{x.title}</h2><p>{x.text}</p><SiteLink href="/tipos-de-racks">Conozca el sistema <ArrowRight/></SiteLink></div></article>)}</div><section className="content-section layout-principles"><div className="content-heading"><span>ANTES DEL PRIMER TRAZO</span><h2>Cuatro decisiones<br/>que definen el layout.</h2></div><div className="content-copy principle-grid">{[["01", "Flujo", "Por dónde entran y salen productos, personas y equipos."], ["02", "Acceso", "Qué SKU requiere acceso directo y con qué frecuencia."], ["03", "Pasillos", "Qué equipo opera y qué holguras necesita con carga."], ["04", "Restricciones", "Columnas, muelles, salidas, rociadores y preparación."]].map(x=><div key={x[0]}><span>{x[0]}</span><b>{x[1]}</b><p>{x[2]}</p></div>)}</div></section><div className="page-next"><span>SIGUIENTE PASO</span><SiteLink href="/calculadora">Estime las posiciones para su edificio <ArrowRight/></SiteLink></div></main>;
}

const softwareRows = [["Plano 2D editable", "Verifique capas, cotas y facilidad de revisión"], ["Múltiples sistemas de rack", "Confirme qué sistemas y configuraciones representa"], ["Conteo de posiciones", "Entienda cómo se calcula y qué supuestos usa"], ["Vistas y presentación", "Evalúe planta, elevaciones, vistas y anotaciones"], ["Lista de materiales", "Revise si genera cantidades trazables al layout"], ["Exportación", "Compruebe formatos, permisos y compatibilidad"]];
function SoftwarePage() {
  return <main className="subpage container"><div className="page-hero"><div><span className="eyebrow">GUÍA DE COMPRA / SOFTWARE</span><h1>Warehouse design software:<br/><em>compare lo que importa.</em></h1><p>El software de diseño de almacenes debe ayudar a su equipo a razonar sobre espacio, racks y flujo. Estas preguntas ordenan una evaluación útil.</p></div><div className="software-hero-art"><div className="software-window"><div className="window-bar"><i/><i/><i/><span>LAYOUT / PROYECTO 04</span></div><RackMark/><div className="software-ruler"><span>PLANTA</span><span>ALZADO</span><span>VISTA 3D</span></div></div><span className="software-caption">DISEÑO · MEDICIÓN · REVISIÓN</span></div></div><section className="content-section software-content"><div className="content-heading"><span>LISTA DE EVALUACIÓN</span><h2>Más que dibujar<br/>pasillos y rectángulos.</h2></div><div className="content-copy"><p>Al comparar warehouse layout design software y herramientas de warehouse mapping, revise si las funciones se ajustan a la forma en que su equipo vende, proyecta, opera o valida un almacén.</p><div className="software-table">{softwareRows.map(([a,b],i)=><div key={a}><span>0{i+1}</span><b>{a}</b><p>{b}</p><Check/></div>)}</div></div></section><section className="evaluation-band"><div><span className="eyebrow">DEL PRIMER CROQUIS AL DOCUMENTO FINAL</span><h2>El mejor software es el que<br/>resuelve su siguiente tarea.</h2></div><div className="eval-steps"><p><span>01</span> Defina quién usará la herramienta</p><p><span>02</span> Pruebe un proyecto real y complejo</p><p><span>03</span> Valide exportaciones y colaboración</p></div></section><section className="content-section"><div className="content-heading"><span>HERRAMIENTAS Y MÉTODOS</span><h2>¿CAD, hojas de cálculo<br/>o software especializado?</h2></div><div className="content-copy"><p>Una hoja de cálculo sirve para estimaciones sencillas; CAD brinda control de dibujo; un software especializado puede conectar geometría, sistemas de rack, conteos y documentación. Compare capacidades concretas con el flujo actual de su equipo, la curva de aprendizaje y sus necesidades de exportación.</p><p>El warehouse layout optimization software no toma decisiones operativas por usted. Revise las reglas que aplica y permita que la persona responsable valide la solución.</p><div className="notice-card compact"><ClipboardCheck/><div><b>Consejo de evaluación</b><p>Pida al proveedor una demostración con un plano, un sistema de rack y un caso de exportación parecidos a los suyos.</p></div></div></div></section><div className="page-next"><span>EXPLORAR UNA HERRAMIENTA</span><SiteLink href="/calculadora">Pruebe la calculadora de racks <ArrowRight/></SiteLink></div></main>;
}
function NotFoundPage() {
  return <main className="subpage not-found"><span className="eyebrow">404 / PÁGINA NO ENCONTRADA</span><h1>Este pasillo<br/><em>no lleva aquí.</em></h1><p>Vuelva al inicio o explore las herramientas y guías disponibles.</p><ButtonLink href="/">Ir al inicio</ButtonLink></main>;
}

export default function Home() {
  const [location] = useLocation();
  const path = location === "/" ? "/" : location.replace(/\/$/, "");
  usePageMeta(path);
  let page: ReactNode;
  switch (path) {
    case "/": page = <HomePage/>; break;
    case "/calculadora": page = <CalculatorPage/>; break;
    case "/proyecto-apr": page = <APRWorkspace/>; break;
    case "/implantacion-apr": page = <APRImplantation/>; break;
    case "/catalogo": page = <ManufacturerCatalog/>; break;
    case "/tipos-de-racks": page = <SystemsPage/>; break;
    case "/capacidad-de-carga": page = <CapacityPage/>; break;
    case "/layouts": page = <LayoutsPage/>; break;
    case "/software-diseno-almacenes": page = <SoftwarePage/>; break;
    default: page = <NotFoundPage/>;
  }
  return <div className="site-shell"><Header current={path}/>{page}<Footer/></div>;
}

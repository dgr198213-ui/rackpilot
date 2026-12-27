# Registro de fuentes y matriz de trazabilidad inicial

**Estado:** inventario de nombres y metadatos de `NORMATIVA.zip`; 52 archivos y 5 directorios (57 entradas ZIP). Hash SHA-256: `9f192bff5154dcceddaf56f6717b7a3061fca63bbbb4c2104330e4fe99d37052`. La inspección íntegra de todos los originales no está completada.  
**Fecha de revisión del archivo:** 2026-12-27.  
**Ámbito inicial:** RackPilot, con prioridad en paletización convencional (APR).  
**Naturaleza:** registro de procedencia y planificación; no certifica vigencia normativa ni valida valores de cálculo.

> Este archivo registra metadatos, títulos y posibles ámbitos de uso. No reproduce cláusulas, tablas de capacidad, figuras ni contenido sustancial de documentos protegidos. Los originales permanecen en la biblioteca privada.

## 1. Resultado del inventario

El registro reproducible de continuidad, con las 52 rutas de archivo, hash del ZIP, funciones ya implementadas, brechas y protocolo anti-duplicidad, está en [`development-evidence-log.md`](./development-evidence-log.md).

El archivo contiene cuatro grupos documentales:

| Grupo | Contenido identificado | Tratamiento |
|---|---|---|
| Normas UNE/EN e ISO | Diseño, especificación, tolerancias, uso/mantenimiento, validación e inspección | Verificar edición, alcance y cláusulas en fuente oficial antes de implementar requisitos |
| NTP y documentos preventivos | NTP 298, 618, 713 y 852; documentos de apoyo | Guías técnicas; no convertir recomendaciones en obligaciones legales sin base jurídica |
| Manuales y catálogos de fabricante | Mecalux, Esnova, Record, Kimer y manuales técnicos de distintas familias | Datos de producto sujetos a modelo, revisión, configuración y procedencia |
| Compendios y material auxiliar | Tablas de cargas, boletines FEM/ERF, dossier y documentación APQ | Material de orientación o índice; rastrear cada dato hasta su fuente primaria |

El ZIP incluye duplicados o copias en más de una carpeta: por ejemplo, NTP 618, NTP 852 y UNE 58014:2012. La duplicidad no representa una fuente independiente ni una edición más reciente.

## 2. Matriz de fuentes normativas y preventivas

| Referencia localizada | Función técnica prevista en RackPilot | Evidencia en biblioteca | Estado para implementación |
|---|---|---|---|
| UNE-EN 15512:2021+A1:2024 (nombre de archivo) | Base de diseño estructural APR: modelo, acciones, análisis y verificaciones | PDF en “NORMATIVA ACTUALIZADA” | **Pendiente de cotejo oficial** de designación, edición, enmiendas, vigencia y cláusulas |
| UNE-EN 15620:2009 (referida en la biblioteca y en NTP 852) | Tolerancias, deformaciones y holguras; geometría e interfaces | Referencia citada; no se localizó PDF independiente en el inventario | **Pendiente**: obtener/cotejar edición oficial aplicable |
| UNE-EN 15629:2009 | Especificación del equipo de almacenaje y datos de entrada del proyecto | PDF en “NORMATIVA ACTUALIZADA” | **Pendiente de cotejo oficial** y de trazabilidad por cláusula |
| UNE-EN 15635:2010 | Uso, inspección y mantenimiento; contexto operativo y de daños | PDF en “01_Normativa_y_NTP” | **Pendiente de cotejo oficial** de estado y edición |
| UNE-EN 15878 | Terminología y clasificación de sistemas | Citada en el material de inspección/UNE; no se localizó PDF independiente | **Pendiente** de identificar edición oficial y alcance |
| UNE 58013:2016 | Tratamiento/gestión de elementos dañados según su ámbito | PDF en “NORMATIVA ACTUALIZADA” | **Pendiente de cotejo oficial**; no codificar umbrales desde resúmenes |
| UNE 58014:2025 | Validación de equipos de almacenaje a lo largo de su vida útil | PDF 2025 y copia histórica UNE 58014:2012 | La publicación de UNE confirma que la edición 2025 sustituye a la 2012; **texto y requisitos concretos pendientes de cotejo** |
| UNE 58018:2022 | Proceso de inspección técnica de equipos de almacenaje en uso | PDF en “NORMATIVA ACTUALIZADA” | **Pendiente de cotejo oficial**; no confundir inspección con cálculo de diseño |
| UNE-EN ISO/IEC 17020:2012 | Requisitos de organismos que realizan inspección; contexto de independencia y competencia | PDF en “NORMATIVA ACTUALIZADA” | **Pendiente** de evaluar aplicabilidad; no implica que RackPilot o su usuario estén acreditados |
| UNE 58014:2012 | Referencia histórica de validación | PDF y archivo de correo | **Histórica/sustituida** por UNE 58014:2025 según publicación UNE consultada |
| NTP 852:2009 | Orientación preventiva para almacenamiento en estanterías metálicas convencionales | Varias copias PDF | Guía técnica INSST; **no es una norma de diseño ni obligatoria por sí misma** |
| NTP 618:2003 | Referencia histórica preventiva para estanterías metálicas | Varias copias PDF | **Sustituida por NTP 852** según INSST; conservar solo como antecedente |
| NTP 298 y NTP 713 | Contexto preventivo histórico/complementario | PDF en “01_Normativa_y_NTP” | Pendiente de revisión de contenido, fecha y estado; no usar como requisito sin verificar |
| DIN 931 | Identificación de tornillería | PDF en “01_Normativa_y_NTP” | No usar para resistencia de unión sin verificar grado, producto, norma aplicable y propiedades declaradas |
| Eurocódigos y legislación aplicable | Acciones, materiales, bases de proyecto y obligaciones legales que correspondan | Referencias en compendios/documentos auxiliares | **No inventariados de forma completa**; definir según proyecto y fuente oficial |

### Comprobaciones externas realizadas

- UNE informa que **UNE 58014:2025** sustituye a **UNE 58014:2012** y describe su objeto como validación de equipos de almacenaje durante su vida útil. Fuente: [Revista UNE, nuevas normas, junio de 2025](https://revista.une.org/81/almacenaje-en-estanterias-metalicas.html) y [suplemento Normas al día nº 80](https://revista.une.org/downloads/suplementos/80.pdf).
- INSST indica expresamente que **NTP 618 está sustituida por NTP 852**. También aclara que las NTP son guías de buenas prácticas y que sus indicaciones no son obligatorias salvo incorporación a una disposición normativa vigente. Fuentes: [INSST – NTP 618](https://www.insst.es/documentacion/colecciones-tecnicas/ntp-notas-tecnicas-de-prevencion/18-serie-ntp-numeros-611-a-645-ano-2003/ntp-618-almacenamiento-en-estanterias-metalicas) y [INSST – NTP 852](https://www.insst.es/documentacion/colecciones-tecnicas/ntp-notas-tecnicas-de-prevencion/24-serie-ntp-numeros-821-a-855-ano-2009/nota-tecnica-de-prevencion-ntp-852).
- UNE describe UNE 58018 como el proceso de inspección técnica de sistemas de almacenaje especificados en UNE-EN 15878. Fuente: [Revista UNE, enero de 2023](https://revista.une.org/54/inspeccion-tecnica-de-equipos-de-almacenaje.html).

Estas comprobaciones no sustituyen la consulta del catálogo oficial UNE ni la lectura autorizada de cada norma. La edición que figura en el nombre de un PDF local se registra como **edición declarada por el archivo**, no como vigencia demostrada.

## 3. Trazabilidad funcional por módulo

| Área de RackPilot | Fuentes candidatas | Datos que deben trazarse | Bloqueo actual |
|---|---|---|---|
| APR — paletización convencional | EN 15512, EN 15620, EN 15629, EN 15635, EN 15878; fabricante | Geometría, perfiles, uniones, acciones, apoyos, tolerancias, configuración y cargas | No habilitar cálculo resistente hasta verificar fuentes, datos de producto y método |
| Drive-in / compactación | Normativa aplicable al sistema, manual específico y fabricante | Bastidores, carriles, apoyos, topes, secuencia de carga y condiciones de uso | Manuales disponibles, pero requieren identificación de fabricante/modelo y revisión |
| Push-back / dinámica | Normativa aplicable y manual específico | Rodillos/carros, pendientes, frenos, carriles, cargas y funcionamiento | No inferir parámetros dinámicos desde catálogos de otra familia |
| Cantiléver | Normativa aplicable y manual/tablas de fabricante | Brazos, columnas, bases, arriostramiento, voladizos y distribución de carga | Tablas de carga sin modelo/configuración exactos no utilizables para dimensionar |
| Inspección y uso | EN 15635, UNE 58013, UNE 58014, UNE 58018, NTP 852 | Identificación, daños, inspecciones, validación, acciones correctivas y registros | Mantener separado de la verificación estructural de diseño |
| Equipos especiales/APQ | Legislación sectorial y documentación APQ aplicable | Sustancia almacenada, instalación, protección contra incendios, compatibilidad y límites sectoriales | Requiere análisis específico; no extrapolar requisitos APR generales |

## 4. Inventario de manuales, catálogos y tablas de fabricante

Los siguientes archivos se localizaron en `Manuales_Tecnicos_Sistemas/`. Se registran como fuentes técnicas privadas, no como normas:

| Documento del archivo | Familia/uso aparente | Estado |
|---|---|---|
| `EV-001_Mecalux_catalogo_APR.pdf` | Mecalux — APR | Pendiente de edición, modelo y alcance |
| `EV-002_Esnova_catalogo_rack_paletizado.pdf` | Esnova — rack paletizado | Pendiente de edición, modelo y alcance |
| `EV-003_Record_memoria_producto_MCPP01.pdf` | Record — memoria de producto MCPP01 | Pendiente de correspondencia exacta con producto |
| `EV-008_Kimer_catalogo_general.pdf` | Kimer — catálogo general | Pendiente de edición y modelo |
| `02 TABLA CARGAS CASTELLANO.pdf` | Tabla de cargas, fabricante no identificado en el nombre | **No utilizable para cálculo** hasta identificar emisor, modelo y revisión |
| `14ACCLES00 Anexo Tablas de Carga_Cantilever Ligero.pdf` | Cantiléver ligero | Pendiente de fabricante, versión y condiciones de uso |
| `Tablas de Carga Bastidores_Feb 2016_ES.pdf` | Tablas de bastidores | Documento fechado 2016; histórico hasta confirmar vigencia |
| `Manual Técnico III DINÁMICAS (Selectaflo. Flowtrack .Push Back .doc` | Dinámicas / push-back | Manual antiguo; verificar fabricante y revisión |
| `Manual Técnico CANTILEVER.doc` | Cantiléver | Manual antiguo; verificar fabricante y revisión |
| `Manual Técnico COMPACTA CARGA PESADA.doc` | Compactación carga pesada | Manual antiguo; verificar fabricante y revisión |
| `Manual Técnico COMPACTA SP80-115.doc` | Compactación SP80-115 | Manual antiguo; verificar fabricante y revisión |
| `Manual Técnico CONVENCIONAL SP 80-115 .doc` | APR SP80-115 | Manual antiguo; verificar fabricante y revisión |
| `Manual Técnico SP-55.doc` | Sistema SP-55 | Manual antiguo; familia exacta pendiente |
| `Manual técnico E.G.R..doc` | Sistema E.G.R. | Manual antiguo; familia exacta pendiente |
| `MANUAL TÉCNICO GENERAL RACKS.doc` | Manual general | Manual antiguo; alcance y fabricante pendientes |
| `Manual Técnico IM-55 (Impex Line).doc` | IM-55 / Impex Line | Manual antiguo; fabricante y revisión pendientes |
| `Manual Técnico IM-55 MOVIL.doc` | IM-55 móvil | Manual antiguo; fabricante y revisión pendientes |
| `Manual técnico IMPEC ESTILO.doc` | Sistema IMPEC Estilo | Manual antiguo; fabricante y revisión pendientes |
| `Manual Técnico SP1- SP2.doc` | Sistemas SP1/SP2 | Manual antiguo; fabricante y revisión pendientes |
| `Manual Técnico General 2009_RAMADA/*` | Manual general Ramada, partes 1–6 y PDF de parte 4 | Material histórico; comprobar si aplica a productos actuales |

El ZIP contiene además:
- `COMPENDIO TÉCNICO Y TABLAS DE CARGAS SEGÚN FABRICANTES Y NORMATIVA ESTRUCTURAL EN SISTEMAS DE ALMACENAMIENTO Y MANIPULACIÓN.pdf`
- `dossier_estanterias_paletas_v1.pdf`
- `Biblioteca_documental_estanterias_APQ_v1.pdf`
- `EV-007_FEM_ERF_Bulletin_02.pdf`

Son documentos auxiliares para localizar temas y fuentes; cualquier requisito o valor extraído debe vincularse a su fuente primaria y al modelo exacto.

## 5. Reglas para importar datos de fabricante

Cada registro importado debe incluir:

- Fabricante y razón social, si consta.
- Familia, modelo, referencia de componente y variante.
- Documento de origen, nombre de archivo y huella SHA-256 del original en el repositorio privado.
- Fecha, revisión, idioma y páginas de procedencia.
- Magnitud, valor, unidad y condiciones de aplicación.
- Configuración cubierta: luz, altura, material, sección, unión, apoyo, arriostramiento y demás variables pertinentes.
- Tipo de dato: geométrico, material, capacidad declarada, tabla, instrucción de montaje o mantenimiento.
- Estado: pendiente, verificado por fuente, histórico, ambiguo o no utilizable.
- Revisor, fecha de validación y cambios posteriores.

**Regla de rechazo:** si no se puede asociar un valor a fabricante + modelo + revisión + configuración + fuente localizable, no se carga como dato apto para cálculo. No combinar valores de distintas familias ni interpolar tablas sin método expresamente documentado y validado.

## 6. Próximas tareas de verificación

1. Cotejar en el catálogo oficial UNE las ediciones de EN 15512, EN 15620, EN 15629, EN 15635, EN 15878 y UNE 58013/58014/58018.
2. Obtener o localizar la fuente oficial de EN 15620 y EN 15878, ausentes como documentos independientes en el ZIP.
3. Identificar fabricante, modelo y revisión de cada manual y tabla de cargas.
4. Extraer un inventario de componentes APR por fabricante sin copiar tablas protegidas al repositorio público.
5. Crear IDs de requisitos solo después de comprobar cláusula, aplicabilidad y criterio de aceptación.
6. Implementar el modelo de datos APR y las validaciones geométricas antes de habilitar fórmulas resistentes.

## 7. Decisión de seguridad para el estado actual

Hasta completar los pasos anteriores:

- La biblioteca se considera **fuente documental de trabajo**, no conjunto de datos validados.
- No se habilitan verificaciones resistentes APR basadas únicamente en este inventario.
- Las capacidades de fabricante se muestran solo si la referencia exacta y sus condiciones están verificadas.
- Los resultados incompletos deben indicar **PENDIENTE / BLOQUEADO / NO VERIFICADO**, nunca “cumple”.
- La documentación normativa original y las tablas protegidas permanecen fuera del repositorio público.


## 8. Catálogo documental ampliado desde la biblioteca

Se incorporó el documento [library-catalogue-baseline.md](./library-catalogue-baseline.md), derivado del índice privado de biblioteca. Registra 28 entidades fabricantes/proveedores/integradores, la taxonomía de sistemas, 18 documentos/portales y el procedimiento para capturar datos de componentes y capacidades. Es un inventario de metadatos: no acredita que los fabricantes, modelos o documentos estén vigentes ni habilita capacidades para cálculo.

La taxonomía separa explícitamente las tipologías de racks de los equipos APQ (armarios, cubetos, depósitos y botellas de gases). Estos últimos no se incorporan al motor estructural APR. También se conserva la distinción entre catálogo comercial, manual de montaje, manual de uso/inspección y tabla de capacidad.

La incorporación de datos al motor exige como mínimo fabricante, modelo, configuración, documento/revisión, página o tabla, unidad y condiciones de aplicación. Si falta trazabilidad, el dato queda pendiente, ambiguo, histórico o no utilizable.

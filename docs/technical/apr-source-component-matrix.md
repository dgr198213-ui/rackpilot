# Matriz de trazabilidad de fuentes por componente APR

**Estado:** identificación documental preliminar a partir del inventario de `NORMATIVA.zip` y los índices de biblioteca consultados el 27-12-2026; no equivale a lectura exhaustiva página a página de todos los originales.  
**Ámbito:** paletización convencional (APR), como primera familia de referencia.  
**Naturaleza:** matriz de procedencia y brechas. No es una validación de producto, una interpretación normativa definitiva ni una autorización para calcular.

> **Regla de uso:** la identificación de un documento no convierte sus datos en datos técnicos verificados. No se incorporan al motor valores de resistencia, capacidad, tolerancia, rigidez o anclaje por el mero hecho de aparecer en un catálogo, memoria o tabla.

## 1. Resultado ejecutivo

La identificación de los documentos permite reconocer familias y componentes APR. Los apartados concretos indicados en esta matriz proceden del examen selectivo disponible; la lectura íntegra y la comprobación visual de cada original siguen pendientes cuando así se indique. La documentación más útil para iniciar la estructura de datos es:

- **Mecalux, catálogo APR, 44 páginas:** identifica bastidores, largueros, pies, placas de nivelación, anclajes, protecciones, refuerzos y criterios de configuración. Es un catálogo de sistema, no una memoria de cálculo de una instalación concreta.
- **Esnova, catálogo de rack paletizado, 20 páginas:** sirve como identificación comercial de la familia; la extracción de texto del PDF está parcialmente codificada y no permite atribuir características técnicas concretas sin inspección visual de las páginas y documentación complementaria.
- **Record, Memoria de Producto MCPP01, edición indicada 22-12-14, 42 páginas:** contiene apartados sobre materiales, bastidores, arriostramientos, puntales, largueros, fijaciones e información de capacidades. El propio documento declara que su contenido es indicativo y no una referencia absoluta; además, es privado, está sujeto a cambios y limita su reproducción/cesión. **No se debe importar como catálogo vigente ni como fuente de valores aptos para cálculo.**
- **Esnova, Anexo 14ACCLES00, Cantilever Ligero, 6 páginas:** identifica una tabla de capacidades de ménsulas y configuraciones estándar. Es una fuente específica de cantiléver ligero, no aplicable a APR convencional ni a otras gamas sin correspondencia documental.
- **Esnova, Tablas de Carga de Bastidores, febrero de 2016, 27 páginas:** contiene familias de bastidor identificadas (por ejemplo, ER76M15, ER76M18, ER76A15, ER100A18 y otras) y condiciones explícitas de aplicación/exclusión. Es material fechado 2016; no se ha acreditado que siga vigente ni que corresponda a una instalación concreta.

No se ha localizado en el ZIP una fuente primaria independiente de UNE-EN 15620. Las referencias secundarias no cubren esa carencia.

## 2. Registro de fuentes revisadas

| ID | Fuente localizada | Identificación documental | Contenido que se ha podido localizar | Estado y uso permitido |
|---|---|---|---|---|
| RP-SRC-APR-001 | `EV-001_Mecalux_catalogo_APR.pdf` | Mecalux; catálogo de estanterías convencionales para palets; 44 páginas; metadatos PDF: creación 2013 y modificación 2026 | Componentes y organización general; bastidores y largueros; pies, placas de nivelación y anclajes; protecciones/refuerzos; apartados dimensionales y tabla de holguras citada por el catálogo | **Identificación de familia/componentes.** Edición técnica y correspondencia con modelos actuales pendientes. No extraer capacidades para cálculo |
| RP-SRC-APR-002 | `EV-002_Esnova_catalogo_rack_paletizado.pdf` | Esnova; rack de paletización; 20 páginas; metadatos PDF 2023 | Presentación comercial de la familia y gama | **Identificación comercial preliminar.** Texto parcialmente codificado; no atribuir geometrías, materiales o capacidades sin lectura de página y fuente técnica específica |
| RP-SRC-APR-003 | `EV-003_Record_memoria_producto_MCPP01.pdf` | Estanterías Record; identificación MCPP01; fecha de edición impresa 22-12-14; 42 páginas | Materiales (2.1); bastidores (2.2.1); arriostramientos (2.2.2); puntales (2.2.3); largueros (2.2.6); fijaciones (2.2.10); informe técnico (3); capacidades (4) | **Referencia histórica/específica y restringida.** El documento se define como indicativo, sujeto a cambios y no reproducible/cedible sin permiso. No importar tablas ni tratar sus datos como vigentes |
| RP-SRC-APR-004 | `Tablas de Carga Bastidores_Feb 2016_ES.pdf` | Esnova; anexo de cargas de bastidores; febrero 2016; 27 páginas | Tablas por designación de bastidor y condiciones de aplicación/exclusión | **Histórica y condicionada.** No usar para dimensionar ni asignar capacidad hasta confirmar revisión vigente, fabricante, modelo, configuración completa y condiciones de la instalación |
| RP-SRC-CAN-001 | `14ACCLES00 Anexo Tablas de Carga_Cantilever Ligero.pdf` | Esnova; documento 14ACCLES00; cantiléver ligero; 6 páginas | Índice: capacidades de carga de ménsulas (p. impresa 5) y configuraciones estándar (p. impresa 6) | **Solo familia cantiléver ligero.** No aplicable al APR; capacidades pendientes de cotejo de modelo, revisión y condiciones |
| RP-SRC-AUX-001 | `COMPENDIO TÉCNICO Y TABLAS DE CARGAS...` | Compendio secundario incluido en el ZIP | Contiene afirmaciones normativas, tablas y criterios atribuidos a normas/fabricantes | **Cuarentena documental.** No usar como fuente de requisitos o valores. Cada afirmación debe rastrearse a norma primaria vigente o documento oficial del fabricante |
| RP-SRC-AUX-002 | `EV-007_FEM_ERF_Bulletin_02.pdf` | Boletín FEM/ERF | Referencia sectorial auxiliar | Pendiente de identificar documento, edición, alcance y correspondencia con requisitos concretos |

### Observaciones de edición y procedencia

1. La fecha de modificación de metadatos de un PDF no demuestra una nueva edición técnica del documento.
2. Una fecha de edición impresa, como la de MCPP01, debe conservarse separada de la fecha de descarga o modificación del archivo.
3. Los nombres de archivo y la marca comercial no bastan para identificar una referencia de componente o generación de producto.
4. La documentación de Record MCPP01 indica expresamente que el contenido es indicativo, puede cambiar sin previo aviso y tiene restricciones de transmisión, reproducción y cesión. Debe respetarse esa limitación.
5. Las tablas Esnova de 2016 incluyen condiciones particulares y exclusiones; no deben separarse de ellas ni convertirse en una capacidad genérica del bastidor.

## 3. Matriz de componente APR y brechas

| Familia / componente | Evidencia documental localizada | Dato que RackPilot podrá registrar | Información adicional obligatoria antes de uso técnico | Estado |
|---|---|---|---|---|
| Bastidor completo | Mecalux catálogo APR; Record MCPP01, 2.2.1; tablas Esnova 2016 por designación de bastidor | Fabricante, familia, designación exacta, altura, fondo, configuración, documento/revisión | Plano de conjunto; despiece; número y disposición de módulos; niveles; uniones; arriostramiento; condiciones y límites de la tabla aplicable | Identificado; no validado |
| Puntal | Mecalux catálogo APR; Record MCPP01, 2.2.3 | Código/modelo, geometría nominal declarada, material y espesor solo si constan en fuente aplicable | Plano de sección acotado; espesor nominal/real y tolerancia; acero y propiedades certificadas; perforaciones; orientación; revisión; curvas o parámetros resistentes si proceden | Identificado; datos específicos pendientes |
| Diagonales y horizontales de bastidor | Mecalux catálogo APR; Record MCPP01, 2.2.2 | Código, tipo, longitud, geometría, patrón de montaje y cantidad | Plano de pieza; material; sección/espesor; uniones; disposición y separación; revisión y configuración de bastidor | Identificado; datos específicos pendientes |
| Larguero | Mecalux catálogo APR; Record MCPP01, 2.2.6; referencias de larguero en tablas Esnova 2016 | Código, sección, longitud, tipo de conector, acabado y configuración | Plano de sección y conjunto; material/espesor; soldaduras; conector; luz; condición de apoyo; tabla/certificado de capacidad aplicable y límites de deformación | Identificado; no usar capacidad |
| Conector / enganche | Mecalux catálogo APR; Record MCPP01, 2.2.6 y detalles de larguero | Código y geometría del conector, número de enganches, unión con puntal | Plano detallado; material; proceso y calidad de soldadura; tolerancias; retención/seguro; ensayo o resistencia declarada para la pareja exacta puntal-larguero | Parcialmente identificado; bloqueado |
| Pie / placa base | Mecalux catálogo APR; Record MCPP01, componentes de bastidor y fijaciones | Código, dimensiones, espesor, geometría y patrón de taladros si están documentados | Plano; material; soldadura al puntal; distribución de presiones; interacción con anclaje y hormigón; condición de apoyo y nivelación | Identificado; bloqueado |
| Placa de nivelación / calzo | Mecalux catálogo APR; Record MCPP01, componentes adicionales | Tipo, espesor, dimensiones, posición y cantidad | Referencia exacta; material; geometría; criterio de apilamiento; límites de uso; detalle de apoyo y nivelación | Identificado; bloqueado |
| Anclaje | Mecalux catálogo APR; Record MCPP01, 2.2.10 y detalles de fijación | Fabricante, modelo, diámetro, longitud, profundidad, material y ETA/documento cuando consten | Tipo de anclaje; aprobación técnica aplicable; hormigón (resistencia, fisuración, espesor); distancias a borde/entre anclajes; profundidad efectiva; acciones y procedimiento de instalación | Identificado como componente; sin datos de cálculo |
| Tornillería y tuercas | Record MCPP01 menciona elementos DIN en su configuración histórica; Mecalux identifica uniones en catálogo | Norma/designación, diámetro, longitud, clase, recubrimiento, fabricante y lote cuando consten | Confirmar aplicación actual, clase y marcado; propiedades mecánicas; par/procedimiento de montaje; unión exacta y trazabilidad de suministro | Referencia histórica; no generalizar |
| Protección de puntal / bastidor | Mecalux catálogo APR; catálogos generales | Modelo, dimensiones, posición, anclaje y compatibilidad | Plano, material, fijación, energía/condición de impacto declarada y compatibilidad con el bastidor concreto | Identificado; capacidad no acreditada |
| Accesorios (soportes, separadores, travesaños, mallas, etc.) | Catálogo Mecalux y memoria Record; familias a confirmar por fabricante | Tipo, referencia, función, geometría y ubicación | Manual/planos del accesorio, carga admisible, fijación y compatibilidad con unidad de carga y sistema | Parcial; por accesorio |
| Unidad de carga y apoyo | Mecalux catálogo APR y especificaciones del proyecto | Dimensiones, masa, base, orientación, salientes y patrón de apoyo | Ficha de carga real; tolerancias; centro de gravedad; distribución de carga; condición de palet y apoyo; interacción con largueros/travesaños | Datos de proyecto necesarios |
| Solera / soporte | Catálogos hacen referencia a fijación al suelo; normas y proyecto deben definir el alcance | Tipo de soporte, espesor, resistencia declarada, juntas y cotas disponibles | Proyecto/ensayos de hormigón; armado; espesor; juntas; fisuración; nivelación; cargas de anclaje; estudio de losa cuando proceda | Sin fuente de proyecto, bloqueado |
| Configuración de niveles y alveolos | Mecalux catálogo APR; Record MCPP01, 2.2.7 | Cotas, número de niveles, luces y unidades por alveolo | Confirmación del plano de instalación, cargas por nivel/módulo, posición de empalmes y configuración exacta | Registrable en prediseño |
| Tolerancias y holguras | Mecalux catálogo cita EN 15620; referencias en índices y compendios | Referencia normativa y clase/condición solo después de verificación | Texto primario de la edición aplicable, apartado, clase de equipo, geometría y tolerancia de montaje/operación correspondiente | **Bloqueado:** falta fuente primaria EN 15620 en el ZIP |
| Inspección y daños | UNE-EN 15635, UNE 58013, UNE 58014:2025, UNE 58018:2022, NTP 852 | Tipo de inspección, elemento, ubicación, evidencia, severidad asignada por procedimiento autorizado | Apartado exacto, edición, procedimiento de inspección y criterio validado por responsable competente | Módulo separado del cálculo de diseño |

## 4. Qué datos puede aceptar el modelo de RackPilot

El modelo de datos debe distinguir, como mínimo, estas clases:

- **Geometría declarada:** dimensiones y coordenadas introducidas por el usuario o tomadas de un plano identificado.
- **Dato de catálogo:** información descriptiva/comercial que identifica una gama, sin presunción de aptitud estructural.
- **Dato técnico de fabricante:** parámetro respaldado por documento específico, modelo, revisión, página/tabla y condiciones de aplicación.
- **Dato calculado:** resultado derivado por un método identificado, con entradas y versión del método.
- **Dato verificado:** dato cuya fuente y correspondencia han sido revisadas por una persona identificada; no equivale por sí mismo a aprobación de diseño.
- **Dato pendiente/ambiguo/histórico/no aplicable:** estados explícitos que no deben transformarse automáticamente en valores utilizables.

Campos mínimos recomendados para cada parámetro técnico:

| Campo | Descripción |
|---|---|
| `manufacturerId` | Fabricante/entidad identificada |
| `productFamily` | Familia de sistema |
| `modelCode` | Código exacto de producto o componente |
| `variant` | Variante/configuración |
| `parameterCode` | Nombre técnico controlado del parámetro |
| `value` / `unit` | Valor y unidad explícitos; nulos si no están acreditados |
| `sourceDocumentId` | Documento de origen |
| `documentRevision` | Edición/revisión declarada |
| `pageOrTable` | Página, tabla, figura o apartado exacto |
| `applicability` | Condiciones y límites de aplicación |
| `status` | `pending`, `identified`, `verified`, `historical`, `ambiguous`, `not_applicable` |
| `reviewedBy` / `reviewedAt` | Revisor y fecha de revisión |
| `evidenceHash` | Huella del original en el repositorio documental privado, cuando esté disponible |

Los valores técnicos no deben existir como números por defecto. Un campo vacío no se reemplaza por un valor genérico del fabricante ni por uno de otro modelo.

## 5. Alertas de calidad documental

### 5.1. Compendio secundario: no importar criterios automáticamente

El compendio técnico incluido en el ZIP contiene afirmaciones presentadas como requisitos normativos o legales, junto con cifras y criterios de aplicación. Entre ellas hay afirmaciones sobre periodicidades obligatorias, umbrales de daño, tolerancias, anclajes y exenciones. El inventario disponible no demuestra que esas afirmaciones estén correctamente atribuidas, vigentes o completas.

**Decisión:** el compendio se conserva como índice de temas para investigar, no como autoridad técnica. Cada afirmación debe contrastarse con el texto primario aplicable, su edición y el ámbito del proyecto. No se codifican sus valores ni sus supuestas obligaciones.

### 5.2. Documentos de fabricante históricos o con alcance limitado

- MCPP01 de Record es una memoria fechada en 2014 y se declara expresamente indicativa. No debe alimentar una biblioteca de capacidades vigentes.
- Las tablas Esnova de bastidores son de febrero de 2016 y condicionan su validez a configuraciones concretas, además de enumerar exclusiones. Su antigüedad y condiciones impiden su uso genérico.
- El anexo 14ACCLES00 se limita a cantiléver ligero; no debe mezclarse con APR ni con cantiléver pesado.
- El catálogo Mecalux es útil para reconocer componentes, pero las dimensiones o capacidades deben enlazarse a la referencia exacta y documentación técnica de la generación de producto correspondiente.
- El catálogo Esnova no sustituye a planos, memorias ni tablas vigentes de la configuración suministrada.

## 6. Bloqueos antes de desarrollar cálculo estructural APR

1. Conseguir/cotejar una fuente primaria autorizada de UNE-EN 15620 y confirmar edición aplicable.
2. Confirmar en catálogo oficial UNE las ediciones y estado de las normas que se pretendan aplicar; no usar el nombre del archivo como prueba de vigencia.
3. Obtener planos de sección y conjunto de los perfiles, conectores, bastidores y uniones de la gama concreta elegida para APR.
4. Obtener declaración de materiales y propiedades mecánicas por referencia exacta y lote/producción cuando sea necesario.
5. Obtener tablas de capacidad o documentación de cálculo del fabricante con hipótesis, configuraciones, limitaciones y revisión.
6. Obtener documentación de anclajes y datos reales del soporte de hormigón/solera.
7. Definir acciones, combinaciones, imperfecciones, modelos de estabilidad y verificaciones conforme al marco normativo aplicable y a una implementación revisada por ingeniería competente.
8. Construir casos de prueba de referencia con resultados independientes y trazables antes de liberar cualquier verificación resistente.

## 7. Decisión de implementación por fases

| Fase | Funcionalidad permitida | Condición de salida |
|---|---|---|
| APR-0 — prediseño | Geometría, implantación, vistas, despiece preliminar, expediente y registro de fuentes | Datos de proyecto explícitos; pendientes visibles; sin afirmaciones de resistencia |
| APR-1 — biblioteca técnica | Catálogo de componentes y parámetros con procedencia, revisión y aplicabilidad | Fuente primaria/ fabricante exacto revisado; control de cambios y permisos |
| APR-2 — cálculo | Métodos de análisis y verificaciones estructurales | Normativa cotejada, entradas completas, métodos documentados, validación independiente y aprobación competente |
| APR-3 — proyecto/expediente | Memoria de cálculo, planos y documentación controlada | Revisión y firma del responsable competente; control de versiones y cambios |

**Conclusión:** el ZIP permite estructurar un catálogo documental y una matriz inicial de componentes, pero todavía no aporta una base suficiente para habilitar cálculo resistente general APR. El siguiente incremento útil es implantar el registro de parámetros y documentos con estados y bloqueos, manteniendo APR-0 como herramienta de prediseño.

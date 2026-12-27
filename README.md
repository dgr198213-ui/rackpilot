# RackPilot

**RackPilot es una herramienta web para conceptualizar, configurar y analizar preliminarmente sistemas de almacenaje industrial.** Su propósito es ayudar a técnicos e ingenieros a pasar de los datos de un almacén y sus unidades de carga a una configuración de almacenaje trazable, comprensible y, progresivamente, verificable.

El proyecto se desarrolla como una plataforma modular. No es únicamente una calculadora de posiciones: debe servir como espacio de trabajo para definir proyectos, describir geometrías, organizar unidades de carga, configurar sistemas y fabricantes, documentar hipótesis y, en fases posteriores, incorporar verificaciones técnicas sustentadas en normativa y documentación de fabricante.

> **Principio fundamental:** ningún resultado técnico debe presentarse como verificado si no se conocen y documentan sus datos de entrada, su fuente, la revisión aplicable y el método utilizado. Los datos desconocidos o no contrastados deben permanecer identificados como pendientes; nunca se sustituyen por valores inventados.

## Objetivo del proyecto

Construir una aplicación técnica modular que permita:

1. **Definir el almacén y el proyecto:** identificación, emplazamiento, dimensiones, condiciones de operación y requisitos.
2. **Describir las unidades de carga:** dimensiones, masa, configuración y características relevantes.
3. **Configurar sistemas de almacenaje:** geometría, bastidores, módulos, bahías, niveles, largueros, accesorios y equipos asociados.
4. **Consultar información de fabricantes:** catálogos y parámetros vinculados a fabricante, familia, modelo, configuración y revisión documental.
5. **Representar la solución:** vistas y despieces que permitan comprender la configuración y revisar sus dimensiones.
6. **Evaluar técnicamente la solución:** incorporar progresivamente acciones, combinaciones y verificaciones estructurales mediante métodos documentados y fuentes trazables.
7. **Generar documentación:** conservar los datos de entrada, hipótesis, fuentes, resultados, advertencias y revisiones del proyecto.

## Alcance funcional previsto

La arquitectura contempla un espacio común de proyecto y módulos técnicos especializados. Entre las tipologías previstas se encuentran:

- **APR / paletización convencional:** sistema de referencia para desarrollar el modelo de proyecto, geometría y configuración.
- **Compactación:** drive-in, sistemas shuttle y bases móviles.
- **Cantiléver.**
- **Dinámica:** pallet live y push-back.
- **Picking y estantería ligera/longspan.**
- **Entreplantas y sistemas multinivel.**
- **Almacenaje automático y autoportante (AS/RS).**

La lista expresa el alcance previsto de la plataforma, no significa que todos los módulos estén implementados ni que sus cálculos estén validados.

## Estado actual

### Base de la aplicación

- Sitio web estático en español.
- Interfaz construida con React, TypeScript, Vite y Wouter.
- No requiere actualmente backend, cuentas de usuario, base de datos ni claves de API.
- Catálogo documental consultable en `/catalogo`, con búsqueda, filtro por sistema y enlaces de referencia a fabricantes y documentos.
- La calculadora general existente ofrece estimaciones preliminares y no constituye un cálculo estructural.

### Espacio de trabajo APR — fase APR-0 / modelo 0.7.0

La primera base del espacio APR permite registrar localmente:

- Identificación del proyecto, cliente y emplazamiento.
- Geometría general del almacén.
- Una o varias unidades de carga, con dimensiones y masa independientes.
- Una configuración APR inicial con varias alineaciones y bahías editables.
- Varios niveles de carga en la configuración APR inicial.
- Vistas SVG en planta, alzado y bastidor isométrico esquemático por alineación, vinculadas a bahías, niveles y despiece; las escalas y limitaciones se indican según los datos disponibles.
- Validaciones geométricas básicas de identificación, luces, cotas, orden de niveles y coherencia del número de bahías.
- Condiciones de operación y estado de los anclajes.
- Equipo de manutención con fabricante, modelo, huella, anchura de pasillo declarada por fabricante y referencia documental (revisión y página).
- Zonas operativas explícitas: pasillos de carretillas, pasos peatonales, carga/descarga y zonas restringidas, con coordenadas, orientación, dimensiones, procedencia y requisito de anchura cuando se conozca.
- Motor geométrico separado y reutilizable para rectángulos orientados, intersecciones SAT y control de límites; las geometrías incompletas/no finitas generan incidencias y no se consideran libres de colisión.
- Pruebas automatizadas nativas (`node:test`) para rotaciones, solapes, separación, contacto de bordes, límites y datos inválidos; integradas en GitHub Actions antes de TypeScript/build.
- Comparación geométrica entre anchura declarada y requisito introducido; detección de intersecciones de pasillos con racks y obstáculos. No equivale a validación normativa ni de maniobrabilidad.
- Campos pendientes de completar.
- Guardado local con aviso ante errores, importación y exportación JSON.
- Generación de un expediente preliminar imprimible desde el navegador y guardable como PDF, con identificación, almacén, unidades de carga, configuración, vistas APR, plano general de implantación, tablas de obstáculos, equipos y zonas operativas, fuentes, pendientes y revisión requerida por ingeniería.
- Selección de fabricantes APR desde el catálogo compartido, con captura de familia y modelo exactos.
- Registro de referencias técnicas por componente: código, documento, revisión, página/tabla, URL o ruta y estado de revisión.
- Despiece técnico preliminar editable: puntales, diagonales, largueros, conectores, placas base, anclajes, protecciones, accesorios y otros elementos.
- Registro por elemento de código, descripción, modelo, cantidad, unidad, origen de cantidad, ubicación, notas y referencia documental vinculada.
- Propuesta geométrica preliminar de puntales y largueros mediante la regla explícita RP-GEO-APR-01; se genera solo cuando el usuario la solicita, conserva componentes manuales y requiere revisión frente a la configuración real.
- Migración automática de proyectos 0.3.0 al esquema 0.4.0, añadiendo un despiece vacío sin inventar componentes ni cantidades.
- Migración automática secuencial de proyectos APR 0.1.0 a 0.7.0, conservando los datos anteriores y dejando vacíos los nuevos campos no conocidos.
- Copia local de recuperación cuando se detecta un JSON guardado incompatible.

El expediente exportado incluye el plano general de implantación cuando existen dimensiones interiores positivas de nave. El plano usa escala uniforme ajustada al formato, conserva las orientaciones y coordenadas declaradas y acompaña el dibujo con tablas de obstáculos, objetos móviles y zonas operativas. Las geometrías incompletas se listan como pendientes y no se dibujan. El expediente se considera documentación de diseño preliminar para revisión; no acredita el cálculo resistente ni la conformidad del sistema. El registro documental por componente está disponible como captura manual. La asociación automática de parámetros, capacidades y tablas del fabricante sigue pendiente y no se realiza en esta fase.

APR-0 es una fase de **definición y captura de datos**. No calcula resistencia, no valida una configuración estructural y no emite declaraciones de conformidad ni certificados de aptitud para uso. La pantalla permite gestionar múltiples unidades de carga, niveles, alineaciones y bahías. Las vistas SVG muestran las alineaciones por separado y generan alzados frontales por alineación. Las proporciones se calculan solo cuando existen las dimensiones necesarias; de lo contrario se indica que el esquema no está a escala. La vista de bastidor relaciona los componentes registrados con su trazabilidad documental, pero no asigna posiciones 3D inexistentes. No dibuja diagonales sin geometría documentada ni representa perfiles, uniones, placas base o anclajes. Los proyectos JSON de los esquemas 0.1.0 y 0.2.0 se migran al esquema 0.3.0 al importarlos o cargarlos localmente. La migración conserva los datos previos y no inventa identificadores de fabricante ni referencias documentales.

## Biblioteca documental incorporada como referencia de desarrollo

Se ha analizado el índice documental privado de la biblioteca y se ha trasladado al repositorio público únicamente un inventario de metadatos y enlaces, sin reproducir normas, tablas de carga ni manuales protegidos.

- Directorio inicial de **28 fabricantes, grupos, proveedores e integradores**, con su rol y familias de sistemas identificadas.
- Taxonomía de **15 tipologías relacionadas con racks y almacenaje**, separando los sistemas químicos/APQ y equipos ajenos al cálculo estructural de estanterías.
- Registro de **18 documentos y portales** de fabricantes y organismos, con ámbito y limitaciones.
- Método de captura de capacidades, perfiles, componentes y tolerancias con fabricante, modelo, configuración, revisión, página y condiciones de aplicación.
- Reglas para mantener los datos ambiguos, históricos o sin fuente como pendientes y bloquear su uso resistente.

El inventario es un punto de partida documental, no una certificación de vigencia ni un catálogo de capacidades verificadas. La inclusión de un fabricante no significa que sus productos estén modelados o que exista documentación suficiente para calcularlos.

## Criterios de rigor técnico y trazabilidad

RackPilot debe distinguir explícitamente entre:

- **Requisito normativo o reglamentario:** fuente, edición y apartado aplicable identificados.
- **Dato de fabricante:** fabricante, producto, modelo, configuración y revisión documental identificados.
- **Dato del proyecto:** valor aportado o medido para la instalación concreta.
- **Hipótesis de cálculo:** supuesto adoptado, justificación y responsable.
- **Criterio interno:** regla de trabajo que no debe confundirse con una obligación normativa.
- **Dato pendiente o no verificado:** información insuficiente para ejecutar o cerrar una comprobación.

Las normas, manuales, catálogos y tablas de capacidad no son intercambiables. No se deben extrapolar capacidades entre fabricantes, modelos o configuraciones. Una tabla solo puede utilizarse cuando se ha identificado su ámbito de aplicación y se conocen las condiciones asociadas.

Los resultados deberán expresar su estado real: estimación, pendiente, bloqueado por falta de datos, no ejecutado, no satisfecho o satisfecho dentro del alcance efectivamente verificado. Una comprobación parcial no equivale a una declaración global de seguridad o conformidad.

La aplicación está concebida como herramienta de apoyo al trabajo técnico. No sustituye la inspección física, la documentación original del fabricante, el juicio profesional ni la revisión y firma de un técnico competente cuando sean necesarias.

## Desarrollo por fases

La evolución se plantea de forma incremental:

1. **Definición del proyecto y datos (APR-0):** identificación, geometría, unidades de carga, configuración inicial, persistencia e intercambio JSON.
2. **Implantación preliminar (modelo 0.7.0):** coordenadas explícitas de alineaciones, obstáculos, envolventes estáticas de unidades de carga/equipos y zonas operativas, con detección geométrica básica y salida al expediente imprimible. No calcula trayectorias, radios de giro, pasillos mínimos, tolerancias ni holguras normativas.
3. **Catálogo técnico:** incorporación controlada de datos de fabricantes con procedencia y revisión.
4. **Modelo de acciones:** definición documentada de acciones, hipótesis y combinaciones aplicables.
5. **Verificaciones estructurales:** implementación por tipología, con métodos, parámetros y límites de aplicación trazables.
6. **Informes técnicos:** generación de documentación reproducible con entradas, fuentes, hipótesis, resultados y advertencias.

Cada fase debe validarse antes de utilizar sus resultados como entrada de una fase posterior. La existencia de una pantalla o de un campo de datos no implica que la función técnica correspondiente esté implementada.

## Catálogo documental en la aplicación

La ruta `/catalogo` presenta el directorio inicial de fabricantes y entidades, permite filtrar por tipología y buscar por nombre o sistema. La pestaña de documentación permite localizar las referencias y abrir sus fuentes. La interfaz mantiene visibles las limitaciones del inventario y no presenta capacidades ni propiedades resistentes. Los metadatos de esta primera versión son una selección estructurada del inventario privado; las fuentes deben verificarse antes de asociarlas a un modelo o instalación.

## Documentación técnica

- `docs/technical/development-evidence-log.md` — registro maestro con hash del ZIP, inventario de 52 archivos, estado de evidencia, funciones ya implementadas, brechas y protocolo para evitar repetir procesos.
- `docs/technical/normative-governance.md`
- `docs/technical/normative-library-inventory.md` — inventario de ediciones y documentos identificados en la biblioteca, con huecos y limitaciones.
- `docs/technical/apr-module-specification.md`
- `docs/technical/source-register-and-traceability.md`
- `docs/technical/apr-source-component-matrix.md` — matriz de fuentes localizadas por componente APR, alcance documental, estados y brechas antes del cálculo.
- `docs/technical/apr-data-model.md`
- `docs/technical/apr-data-model-0.3.md` — selección de fabricantes y referencias técnicas por componente.
- `docs/technical/apr-data-model-0.4.md` — despiece preliminar, cantidades estimadas/manuales y migración de esquema.
- `docs/technical/apr-data-model-0.5.md` — coordenadas de implantación, huellas exteriores explícitas, obstáculos y alcance de detección geométrica.
- `docs/technical/apr-data-model-0.6.md` — envolventes estáticas de unidades de carga y equipos de manutención.
- `docs/technical/apr-data-model-0.7.md` — ficha documental de equipos, zonas operativas y comparaciones geométricas de anchura.
- `docs/technical/apr-implantation-specification.md` — sistema de referencia, motor geométrico SAT, pruebas automatizadas, exportación y límites de las comprobaciones.
- `client/src/lib/apr-geometry.js` y `tests/apr-geometry.test.mjs` — primitivas geométricas puras y pruebas unitarias reproducibles.
- `docs/technical/apr-drawings-specification.md` — alcance, reglas de escala y limitaciones de las vistas SVG APR y del bastidor isométrico.
- `docs/technical/library-catalogue-baseline.md` — directorio documental de fabricantes, taxonomía de sistemas, documentos y reglas de importación.

La documentación original y las tablas protegidas de fabricantes deben mantenerse en sus repositorios autorizados. No deben copiarse íntegramente a un repositorio público sin comprobar previamente los derechos y condiciones de uso y distribución.

## Requisitos

- Node.js 20.19+ o 22.12+
- pnpm 10

## Ejecutar en local

```sh
pnpm install
pnpm dev
```

Para validar la versión de producción:

```sh
pnpm check
pnpm build
pnpm preview
```

El resultado estático se genera en `dist/public/` y puede alojarse en cualquier hosting compatible con archivos estáticos.

## GitHub Pages

El repositorio incluye un workflow que compila el sitio para su ruta de proyecto y lo publica con GitHub Pages. En GitHub, habilite **Settings → Pages → Build and deployment → GitHub Actions**. El workflow se ejecuta al subir cambios a `main` y publica `dist/public/`.

---

**Definición resumida:** RackPilot aspira a ser un entorno modular y trazable para definir, configurar, representar y evaluar técnicamente sistemas de almacenaje industrial, desde los datos iniciales del almacén hasta verificaciones documentadas. La prioridad es la fiabilidad de los datos y de los métodos; nunca aparentar una validación que todavía no existe.

# Especificación de implantación APR — versión 0.7.0

## Propósito

Representar una distribución preliminar de alineaciones APR dentro de una nave, con coordenadas explícitas, obstáculos, objetos estáticos y zonas operativas. Facilita la preparación de ofertas y la revisión espacial inicial antes de elaborar un plano técnico definitivo.

## Datos de entrada

- Anchura y longitud interiores de la nave.
- Coordenadas X/Y, orientación y huella exterior de cada alineación.
- Obstáculos con coordenadas X/Y, anchura y profundidad.
- Unidades de carga y equipos de manutención con posición, orientación y huella estática.
- Zonas operativas con tipo, posición, orientación, dimensiones, procedencia y requisito de anchura opcional.

La longitud y profundidad exteriores de las alineaciones no se infieren desde las luces libres de las bahías ni desde el fondo nominal del bastidor: deben contemplar la huella real y ser facilitadas expresamente.

## Sistema de coordenadas

Origen en la esquina interior inferior izquierda de la nave. Eje X sobre la anchura interior; eje Y sobre la longitud interior. Todas las magnitudes lineales se expresan en milímetros. El giro positivo es antihorario. La posición de cada rectángulo se refiere a su esquina local inferior izquierda antes de aplicar la rotación.

## Motor geométrico

Las funciones puras están separadas en `client/src/lib/apr-geometry.js`:

- `rectanglePolygon`: genera los cuatro vértices de un rectángulo orientado y rechaza valores no finitos o dimensiones no positivas.
- `polygonsIntersect`: aplica el teorema de separación de ejes (SAT) a polígonos convexos.
- `polygonWithinBounds`: comprueba que todos los vértices están dentro del perímetro rectangular declarado, con una tolerancia numérica explícita.

**Criterio conservador:** el contacto entre bordes o vértices se considera intersección. Se aplica una tolerancia numérica de (10^{-7}) en las proyecciones SAT y en el control de límites. No es una holgura física ni normativa.

## Comprobaciones realizadas

- Solape entre huellas completas de alineaciones.
- Solape de alineaciones con obstáculos.
- Salida de las huellas de alineaciones, objetos y zonas respecto a los límites interiores válidos.
- Solape de huellas estáticas de unidades de carga/equipos con obstáculos y entre sí.
- Intersección de equipos de manutención con huellas de alineaciones.
- Intersección de pasillos de carretillas con huellas APR y obstáculos.
- Comparación de la anchura introducida de un pasillo con el requisito de anchura introducido, cuando ambos son positivos y finitos.
- Avisos explícitos cuando faltan geometrías o las dimensiones de nave no permiten comprobar el perímetro.

Las geometrías incompletas o inválidas no se consideran libres de colisión: quedan sin evaluar y deben aparecer como incidencia. Los obstáculos no orientables se representan alineados con los ejes de nave.

## Pruebas automatizadas

El conjunto `tests/apr-geometry.test.mjs` usa el ejecutor nativo `node:test` y cubre:

- Transformación de rectángulos sin giro y con giro de 90°.
- Intersección SAT entre rectángulos girados.
- Separación entre rectángulos.
- Contacto de bordes.
- Comprobación de límites con una huella girada.
- Rechazo de dimensiones nulas/negativas, NaN e infinito.
- Rechazo de límites de nave no válidos.

Comandos:

```sh
pnpm test:geometry
pnpm check
pnpm build
```

El workflow de validación ejecuta las pruebas geométricas antes de TypeScript y de la compilación de producción.

## Representación y exportación

El plano general de la interfaz y el expediente imprimible usan la misma convención de coordenadas y rotación. El expediente incorpora el plano cuando las dimensiones interiores de nave son positivas y tablas de obstáculos, objetos móviles y zonas operativas. Los registros incompletos se listan como pendientes y no se representan como geometría colocada.

El plano de impresión ajusta una escala uniforme al formato. Es una representación de prediseño basada en los datos introducidos; no sustituye un levantamiento ni un plano de ejecución.

## Envolventes estáticas y zonas operativas

Las unidades de carga y los equipos se representan mediante huellas rectangulares estáticas. Para equipos se pueden registrar fabricante, modelo, anchura de pasillo declarada y referencia documental (documento, revisión y página/tabla). La presencia de esos campos no verifica la fuente ni su correspondencia con el equipo real.

Las zonas se registran como rectángulos orientados: pasillos de carretillas, pasos peatonales, carga/descarga y zonas restringidas. No se deducen pasillos a partir de separaciones entre alineaciones ni se asumen caras operativas.

La comparación de anchura es aritmética/geométrica y no determina aplicabilidad ni cumplimiento del RD 486/1997, RD 1215/1997, UNE-EN 15620 u otras disposiciones. Tampoco calcula maniobras, radios de giro, barridos de mástil, desplazamiento de horquillas, trayectorias o envolventes dinámicas.

## Limitaciones y evolución pendiente

- Obstáculos orientables y polígonos no rectangulares.
- Pilares, puertas, muelles, instalaciones y zonas restringidas con clases propias.
- Comprobación de pasillos libres a partir de distancias reales entre geometrías, sin inferir caras operativas.
- Unidades de carga asociadas a huecos y niveles concretos.
- Envolventes dinámicas y trayectorias de equipos, únicamente con datos documentados.
- Pruebas de integración de las incidencias generadas por la pantalla con proyectos completos.

## Seguridad técnica

La vista es una herramienta de prediseño y coordinación. No sustituye el levantamiento de nave, el plano de arquitectura, la coordinación de instalaciones, la revisión de circulación, la documentación original del fabricante ni la aprobación de ingeniería. No es un plano de ejecución, no certifica distancias reglamentarias y no acredita la seguridad de uso. La ausencia de incidencias solo significa que no se detectaron intersecciones dentro del alcance y de los datos válidos disponibles.

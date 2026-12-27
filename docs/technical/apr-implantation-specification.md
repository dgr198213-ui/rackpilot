# Especificación de implantación APR — versión 0.7.0

## Propósito

Representar una distribución preliminar de alineaciones APR en el interior de una nave, con coordenadas explícitas y obstáculos rectangulares conocidos. Facilita la preparación de ofertas y la revisión espacial inicial antes de elaborar un plano técnico definitivo.

## Datos de entrada

- Anchura y longitud interiores de la nave ya registradas en el proyecto.
- Coordenadas X/Y y orientación de cada alineación.
- Longitud y profundidad exteriores de la huella de implantación, introducidas expresamente.
- Obstáculos con coordenadas X/Y, anchura y profundidad.
- Identificadores y nombres de alineaciones y obstáculos.

La longitud y profundidad exteriores no se infieren desde las luces libres de las bahías ni desde el fondo nominal del bastidor: deben contemplar lo que corresponda a la huella real y ser facilitadas por el responsable del diseño.

## Sistema de coordenadas

Origen en la esquina interior inferior izquierda de la nave. Eje X sobre la anchura interior; eje Y sobre la longitud interior. Todas las magnitudes lineales se expresan en milímetros. El giro positivo es antihorario. La posición se refiere a la esquina local inferior izquierda de la huella rectangular de la alineación.

## Representación

- El contorno de nave utiliza las dimensiones interiores declaradas.
- Cada alineación se representa como rectángulo girado con la huella exterior declarada.
- Los obstáculos se representan como rectángulos alineados con los ejes.
- La vista solo se considera proporcional cuando se conocen ambas dimensiones interiores de nave.
- Las alineaciones sin posición, orientación o huella completa no se dibujan como geometría colocada; sus datos permanecen pendientes.

## Detección geométrica

La detección de solapes usa intersección de polígonos rectangulares mediante separación de ejes. Los límites de nave se evalúan comprobando los vértices de la huella girada. Se comparan huellas de alineaciones entre sí y contra obstáculos con geometría completa.

No se aplican holguras, márgenes, anchos de pasillo ni tolerancias implícitas. El campo de requisito de pasillo del proyecto se conserva como dato aportado, pero todavía no se contrasta geométricamente contra una anchura medida entre alineaciones. No se declara que una implantación sea operativa o conforme porque no se detecten solapes. Los obstáculos solo representan lo que el usuario haya introducido.

## Envolventes estáticas de objetos móviles (0.6.0)

La implantación admite objetos situados de tipo unidad de carga o equipo de manutención. Cada objeto requiere coordenadas, orientación, anchura, profundidad y referencia de procedencia. Se dibuja como huella rectangular estática.

Las comprobaciones comparan estas huellas con obstáculos y entre sí. Para equipos de manutención se comprueba además la intersección con huellas completas de alineaciones. Las unidades de carga no se comparan con la huella general del rack, ya que pueden estar depositadas dentro del sistema y no existe todavía geometría de hueco individual asociada a cada carga.

La envolvente declarada no representa una trayectoria, radio de giro, barrido de mástil, desplazamiento de horquillas ni volumen dinámico. No se infieren dimensiones desde el nombre comercial del equipo.

## Zonas operativas (0.7.0)

Cada zona se define mediante tipo, nombre, coordenadas X/Y, anchura, longitud, orientación, fuente y requisito de anchura libre opcional. No se deducen pasillos a partir de separaciones entre alineaciones ni se asumen caras operativas. Para pasillos de carretillas se compara la anchura declarada con el requisito introducido y se detectan intersecciones con huellas APR y obstáculos. La comparación no determina la aplicabilidad ni el cumplimiento de RD 486/1997, RD 1215/1997, UNE-EN 15620 u otras disposiciones. Tampoco calcula maniobras, radios de giro, barridos ni trayectorias.

Los equipos de manutención admiten fabricante, modelo, anchura de pasillo declarada por el fabricante y referencia documental separada en documento, revisión y página/tabla. La presencia de esos campos no verifica la fuente ni su correspondencia con el equipo real.

## Exportación al expediente (implementada en APR 0.7.0)\n\nEl expediente imprimible incorpora el plano general cuando las dimensiones interiores de nave son positivas. Se utiliza una escala uniforme ajustada al formato de impresión, con origen en la esquina interior inferior izquierda. Se incluyen tablas de obstáculos, objetos móviles y zonas operativas con coordenadas, dimensiones, orientación, procedencia y, para equipos, fabricante, modelo, anchura de pasillo declarada y referencia documental. Las geometrías incompletas se identifican como pendientes y no se representan. La exportación sigue siendo un plano de prediseño: no calcula recorridos ni certifica circulación segura.\n\n## Evolución pendiente

- Obstáculos orientables y polígonos no rectangulares.
- Pilares, puertas, muelles, instalaciones y zonas restringidas con clases propias.
- Pasillos y zonas operativas definidas mediante requisitos de proyecto y fuentes verificadas.
- Unidades de carga y equipos de manutención representados con geometría y envolventes de operación documentadas.
- Evolución a polígonos y obstáculos orientables.
- Pruebas automatizadas de transformaciones, límites y detección de intersecciones.
- Pruebas automatizadas de transformaciones, límites y detección de intersecciones.

## Seguridad técnica

La vista es una herramienta de prediseño y coordinación. No sustituye levantamiento de nave, plano de arquitectura, coordinación de instalaciones, revisión de circulación, documentación del fabricante ni aprobación de ingeniería. No es un plano de ejecución ni certifica distancias reglamentarias.
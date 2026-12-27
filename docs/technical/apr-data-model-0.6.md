# Modelo de datos APR — esquema 0.6.0

## Objetivo

El esquema 0.6.0 incorpora objetos de carga y equipos de manutención situados en una posición estática dentro del plano general. Su propósito es permitir una revisión geométrica preliminar de las envolventes expresamente declaradas.

## Nuevo campo: mobileEnvelopes

Cada registro contiene:

- `id`: identificador estable.
- `name`: denominación visible.
- `kind`: `load_unit` o `handling_equipment`.
- `xMm`, `yMm`: coordenadas de la esquina local inferior izquierda de la huella.
- `widthMm`, `depthMm`: dimensiones exteriores de la envolvente en planta.
- `angleDeg`: orientación antihoraria respecto al eje X.
- `source`: referencia documental o procedencia declarada por el usuario.

Los datos no se completan automáticamente a partir del nombre de una carretilla, transpaleta, palet o unidad de carga. La fuente debe identificar documento, revisión y página o tabla cuando proceda.

## Uso en el plano

- Los registros completos se representan como rectángulos orientados.
- Los objetos incompletos permanecen pendientes y no participan en la geometría.
- Las unidades de carga se tratan como objetos situados estáticamente; no se consideran cargas almacenadas en los niveles de rack.
- Los equipos de manutención se representan mediante una huella estática declarada por el usuario.

## Comprobaciones

- Intersección de las envolventes móviles completas con obstáculos registrados.
- Intersección de envolventes móviles entre sí.
- Intersección de la envolvente estática de un equipo de manutención con huellas completas de alineaciones.
- Las unidades de carga no se comparan contra la huella de rack, porque su representación puede corresponder a una unidad situada dentro del sistema y la huella general de alineación no describe la geometría de cada hueco.

Las comprobaciones son geométricas y preliminares. No equivalen a análisis de circulación ni a validación operativa.

## Migración

- Los proyectos 0.1.0 a 0.5.0 migran secuencialmente a 0.6.0.
- Se añade `mobileEnvelopes: []`.
- No se crean equipos, unidades de carga situadas ni dimensiones a partir de texto o de datos no verificados.
- Se conservan los campos existentes.

## Exclusiones

No se calculan trayectorias, radios de giro, envolventes dinámicas, barridos de mástil, desplazamiento de horquillas, alturas de elevación, estabilidad de equipos, pasillos mínimos, distancias de seguridad ni tolerancias. Tampoco se deduce la envolvente de una máquina desde su denominación comercial.

La ausencia de intersecciones no acredita que el equipo pueda circular, maniobrar, elevar o depositar una carga con seguridad.

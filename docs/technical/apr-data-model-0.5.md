# Modelo de datos APR — esquema 0.5.0

## Objetivo

El esquema 0.5.0 añade una base explícita para la implantación preliminar de alineaciones dentro de la nave. La geometría de implantación se mantiene separada de las luces libres de bahía y de las dimensiones comerciales de bastidores: no se deducen huellas exteriores a partir de dimensiones parciales.

## Cambios de modelo

### Alineación (RackRow)

Se añaden:
- placement.xMm: coordenada X de la esquina de referencia de la huella, en mm.
- placement.yMm: coordenada Y de la esquina de referencia de la huella, en mm.
- placement.angleDeg: giro antihorario en grados respecto al eje X.
- footprintLengthMm: longitud exterior de implantación declarada.
- footprintDepthMm: profundidad exterior de implantación declarada.

La huella es un rectángulo orientado. La esquina de referencia es la esquina local inferior izquierda antes de aplicar el giro. No se calcula automáticamente desde las bahías, el fondo del bastidor ni el catálogo.

### Obstáculos (siteObstacles)

Cada obstáculo registra identificador, nombre, coordenadas X/Y, anchura y profundidad. En esta versión los obstáculos son rectángulos alineados con los ejes de la nave. No se infiere su posición ni su tamaño.

### Sistema de referencia

- Origen: esquina interior inferior izquierda de la nave.
- X: dirección de anchura interior.
- Y: dirección de longitud interior.
- Unidad: milímetros.
- Ángulo positivo: antihorario.
- Las coordenadas se refieren a la esquina inferior izquierda local de la huella de alineación.

## Migración

- Los proyectos 0.1.0, 0.2.0, 0.3.0 y 0.4.0 migran secuencialmente a 0.5.0.
- Para cada alineación existente se añaden coordenadas, orientación y huella exterior con valor null.
- Se crea siteObstacles: [].
- No se asignan posiciones, dimensiones, pasillos ni obstáculos por defecto.
- Los datos previos se conservan.

## Comprobaciones geométricas APR-0.5

Solo se ejecutan cuando las dimensiones requeridas están declaradas:
1. Comprobación de que los vértices de la huella rectangular de una alineación quedan dentro de los límites interiores conocidos de la nave.
2. Detección de intersección geométrica entre huellas de alineaciones mediante separación de ejes para rectángulos orientados.
3. Detección de intersección entre huellas de alineaciones y obstáculos rectangulares conocidos.

Los solapes se presentan como incidencias geométricas preliminares, no como una declaración de interferencia de montaje o incumplimiento normativo. Si faltan dimensiones, posición u orientación, el elemento queda fuera de la comprobación y se informa como pendiente.

## Exclusiones y límites

- No se deduce la huella exterior sumando luces libres de bahía.
- No se convierte el fondo de bastidor en profundidad de implantación.
- No se modelan pilares, puertas, muelles, rociadores, luminarias, instalaciones, recorridos peatonales ni equipos móviles salvo que el usuario los registre como obstáculos rectangulares.
- Los obstáculos no tienen rotación en esta versión.
- No se calculan pasillos, radios de giro, distancias de seguridad, holguras de operación ni tolerancias.
- No se aplican valores atribuidos a UNE-EN 15620 porque la fuente primaria aplicable no está disponible en la biblioteca del proyecto.
- No se valida la compatibilidad con equipos de manutención, unidades de carga ni normativa de incendios.
- El plano no es un plano de ejecución, montaje, fabricación ni certificación.

La ausencia de solapes detectados significa únicamente que no se han encontrado intersecciones entre las huellas completas y los obstáculos introducidos en el alcance geométrico disponible.
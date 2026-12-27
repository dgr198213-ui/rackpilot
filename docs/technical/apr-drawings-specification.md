# Representación geométrica APR — versión inicial

## Objetivo
Incorporar vistas SVG vinculadas a la geometría declarada en el proyecto APR para facilitar la revisión de ofertas y el intercambio con ingeniería. Las vistas se incluyen en el espacio de trabajo y en el expediente imprimible/PDF.

## Entradas utilizadas
- Alineaciones y nombres declarados.
- Bahías y nombres declarados.
- Luz libre de cada bahía, cuando se ha introducido.
- Altura total declarada del rack.
- Cotas de los niveles declaradas.
- Fondo de bastidor declarado, mostrado como dato de referencia.

No se generan ni se infieren dimensiones que no estén en el proyecto.

## Planta
- Representa cada alineación como una secuencia lineal de bahías.
- Usa proporciones de anchura únicamente cuando todas las luces de una alineación son positivas y conocidas.
- Si falta alguna luz, distribuye las bahías de forma esquemática y lo advierte expresamente.
- No coloca alineaciones en coordenadas relativas porque el modelo no contiene posición, orientación, separación entre filas ni pasillos por alineación.

## Alzado
- Presenta una vista frontal independiente por alineación.
- Dibuja los niveles registrados y etiqueta las cotas introducidas.
- Usa escala vertical solo cuando están definidas la altura total y todas las cotas de nivel, y las cotas quedan por debajo de la altura total.
- En otro caso, distribuye los niveles de forma esquemática y muestra una advertencia.
- Las líneas son símbolos de nivel, no perfiles comerciales ni uniones estructurales.

## Uso en expediente
Las vistas se imprimen como SVG vectorial junto con el expediente preliminar. Se conservan las advertencias de escala y alcance.

## Limitaciones deliberadas
No se dibujan secciones de puntales/largueros, diagonales, uniones, placas base, anclajes, protecciones, tolerancias, palets, equipos de manutención ni interferencias. No existe aún información suficiente sobre coordenadas de implantación, profundidad de filas, separaciones, marcos, posición de arriostramientos o detalles de fabricante. La vista no es un plano de fabricación o montaje ni valida la resistencia, estabilidad, anclajes o losa.

## Base documental
El desarrollo toma como marco funcional la clasificación de componentes y la separación entre especificación, geometría/tolerancias y diseño estructural reflejada en el inventario documental de la biblioteca (UNE-EN 15629, UNE-EN 15620 y UNE-EN 15512, respectivamente). No incorpora valores numéricos normativos ni reproduce contenido protegido. La edición y aplicabilidad de cada norma deben confirmarse contra la fuente oficial y el proyecto concreto.


## Control de fuentes consultadas

El inventario de archivos normativos y técnicos efectivamente identificados, junto con sus estados y huecos documentales, se mantiene en `normative-library-inventory.md`. En particular, el archivo de trabajo contiene una copia identificada de UNE-EN 15512:2021+A1 (octubre de 2024) y no contiene un PDF primario de UNE-EN 15620. Por ello, esta vista no implementa tolerancias ni holguras normativas.


## Vista tridimensional esquemática de bastidor

El componente `APRFrameView` genera una vista isométrica conceptual por alineación y la incluye en el expediente imprimible. Se alimenta exclusivamente de:
- Límites de bahía declarados en la alineación.
- Cotas de nivel registradas.
- Altura total y fondo de bastidor introducidos.
- Componentes y referencias documentales existentes en el despiece.

### Elementos dibujados
- Puntales frontales y posteriores como líneas esquemáticas.
- Largueros en las cotas de nivel registradas.
- Líneas de profundidad para sugerir el volumen del conjunto.

La proyección en profundidad es ilustrativa y no está a escala. El fondo real se muestra como dato textual cuando existe, pero no se transforma en una sección comercial ni en una geometría de unión.

### Despiece vinculado
Se presenta cada componente existente con categoría, código, descripción, modelo, cantidad, origen, ubicación y estado del vínculo documental. La asociación con una referencia no se interpreta como validación independiente. No se asigna automáticamente una posición 3D a los componentes porque el esquema de datos no contiene coordenadas de componente.

### Arriostramientos y detalles
Si existen registros de arriostramiento, se informa de su presencia y de que su posición no está definida. No se dibujan diagonales ficticias. Tampoco se dibujan conectores, placas base, anclajes o protecciones sin geometría y documentación exactas.

### Limitaciones
La vista no es un modelo BIM, plano de fabricación o montaje, ni cálculo estructural. No valida resistencia, estabilidad, deformaciones, conexiones, anclajes, losa o compatibilidad de componentes. La representación utiliza una alineación por vista; todas las alineaciones se presentan por separado.

# Especificación inicial del módulo APR de RackPilot

**Estado:** alcance funcional inicial; motor estructural aún no validado.  
**Objetivo:** construir un flujo de trabajo técnico útil para definir y documentar una instalación de estantería convencional ajustable para palets, sin presentar estimaciones como verificaciones resistentes.

## 1. Flujo de usuario

1. Crear una instalación/proyecto.
2. Definir unidad de carga y condiciones de uso.
3. Definir geometría de la estantería y distribución de niveles.
4. Seleccionar fabricante, familia y modelo cuando exista documentación trazable.
5. Introducir componentes y propiedades verificadas.
6. Revisar datos incompletos, incompatibilidades y supuestos.
7. Ejecutar únicamente las comprobaciones implementadas y verificadas.
8. Emitir una ficha de resultados con entradas, unidades, fuentes, hipótesis, incidencias y versión del motor.

## 2. Datos mínimos a modelar

### Proyecto y uso
- Identificador, emplazamiento, fecha y revisión.
- Tipo de instalación y configuración.
- Equipo de manutención y condiciones de operación.
- Condiciones ambientales relevantes, cuando proceda.

### Unidad de carga
- Tipo de palet y dimensiones.
- Masa bruta máxima y distribución de carga.
- Voladizos, holguras y orientación.
- Variabilidad de las unidades de carga.

### Geometría
- Altura total y número de niveles.
- Número de módulos y alineaciones.
- Luz entre bastidores, profundidad y separación.
- Niveles de carga y cotas.
- Posición de cargas y configuración de pasillos.

### Componentes y material
- Fabricante, modelo y código de componente.
- Identificación de puntales, diagonales, largueros, conectores, placas base y anclajes.
- Propiedades geométricas y mecánicas con fuente y versión.
- Uniones y condiciones de apoyo, sin asumir valores por defecto no verificados.

### Acciones y condiciones
- Cargas permanentes y variables aplicables.
- Acciones de operación y accidentalidad que correspondan.
- Combinaciones y coeficientes solo cuando estén vinculados a la fuente aplicable.
- Condiciones del suelo, fijaciones y restricciones del proyecto.

## 3. Etapas de implementación

### APR-0 — Modelo geométrico y de datos
- Unidades coherentes y validación de entradas.
- Modelo de proyecto con varias unidades de carga, niveles, alineaciones y bahías editables.
- Esquemas organizativos de bahías en planta y niveles en alzado, sin escala ni valor de plano de montaje.
- Validaciones geométricas básicas: dimensiones positivas, cotas ascendentes, niveles bajo la altura total y contador de bahías coherente.
- Migración controlada de proyectos JSON 0.1.0 a 0.2.0.
- Esquema visual 2D preliminar.
- Persistencia local, recuperación best-effort de JSON incompatible e importación/exportación del proyecto.
- Sin declaración de capacidad estructural.

### APR-1 — Datos de fabricante
- Catálogo de modelos y componentes.
- Importación controlada de fichas y tablas.
- Procedencia, fecha, revisión y ámbito de validez.
- Rechazo de datos ambiguos o sin identificación suficiente.

### APR-2 — Acciones y combinaciones
- Definición documentada de acciones.
- Unidades, signos, casos y combinaciones.
- Pruebas unitarias de cada operación.
- No implementar coeficientes hasta verificar la fuente primaria.

### APR-3 — Verificaciones estructurales
- Implementación por comprobación independiente.
- Dominio de aplicación y condiciones límite explícitos.
- Casos de referencia calculados independientemente.
- Revisión técnica antes de habilitar el resultado como verificado.

### APR-4 — Informe técnico
- Geometría y configuración.
- Entradas y procedencia.
- Hipótesis, exclusiones y limitaciones.
- Resultados por comprobación y estado.
- Fuentes, edición, versión del motor y trazabilidad.

## 4. Estados de cada comprobación

- **No ejecutada:** todavía no implementada.
- **Bloqueada:** faltan datos o la configuración queda fuera del ámbito.
- **Informativa:** estimación sin validación estructural.
- **No satisfecha:** la comprobación ejecutada no cumple el criterio definido.
- **Satisfecha:** la comprobación implementada cumple dentro de su ámbito y con entradas verificadas.
- **Pendiente de revisión:** resultado calculado que requiere revisión profesional.

La interfaz no debe usar un simple indicador verde de “correcto” para ocultar hipótesis, limitaciones o comprobaciones no ejecutadas.

## 5. Criterios de aceptación del primer incremento

- El usuario puede crear y editar una configuración APR.
- Las entradas tienen unidades y validación de rango/formato.
- Los datos de fabricante conservan modelo, fuente y revisión.
- El sistema identifica datos ausentes y evita cálculos no permitidos.
- El proyecto se puede exportar e importar sin pérdida de información.
- Las pruebas cubren geometría, conversiones de unidades, validación y persistencia.
- La interfaz diferencia de forma inequívoca estimación y cálculo estructural.
- No se publican textos normativos ni tablas protegidas.

## 6. Fuera de alcance de la primera entrega

- Declarar conformidad normativa automática.
- Emitir certificados de aptitud para uso.
- Sustituir cálculo firmado o revisión de profesional competente.
- Extrapolar capacidades entre fabricantes o familias.
- Calcular componentes cuyas propiedades, uniones o condiciones de contorno no estén verificadas.

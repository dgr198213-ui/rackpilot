# Base normativa y gobierno técnico de RackPilot

**Estado:** marco de trabajo inicial; no constituye una declaración de conformidad normativa.  
**Ámbito:** desarrollo de RackPilot, comenzando por paletización convencional (APR).  
**Regla de publicación:** no incorporar al repositorio público textos completos, tablas protegidas, figuras ni reproducciones sustanciales de normas o manuales sin autorización expresa.

## 1. Jerarquía de fuentes

1. Legislación aplicable y texto oficial consolidado, dentro de su ámbito.
2. Norma técnica aplicable, en la edición y alcance verificados para el proyecto.
3. Especificación, planos, cálculos y condiciones particulares del proyecto.
4. Documentación técnica del fabricante correspondiente al modelo, perfil, unión y configuración exactos.
5. Procedimientos internos y criterios de ingeniería, identificados como tales y nunca presentados como exigencia normativa.

Una fuente de nivel inferior no puede modificar ni sustituir un requisito de una fuente superior. Los manuales y catálogos comerciales sirven para identificar productos y datos del fabricante, no para atribuirles rango normativo.

## 2. Fuentes normativas a revisar

El inventario documental inicial incluye referencias a:

- UNE-EN 15512: diseño estructural de sistemas de estanterías ajustables para carga paletizada.
- UNE-EN 15620: tolerancias, deformaciones y holguras.
- UNE-EN 15629: especificación de equipos de almacenaje.
- UNE-EN 15635: uso y mantenimiento del equipo de almacenamiento.
- UNE-EN 15878: términos y definiciones.
- UNE 58013: tratamiento de elementos dañados.
- UNE 58014: validación para el uso de sistemas de almacenamiento.
- Eurocódigos y legislación española/europea que resulten aplicables al caso.

**Importante:** esta lista es un inventario de trabajo, no una confirmación de vigencia, aplicabilidad ni obligatoriedad. El archivo documental entregado contiene una copia UNE-EN 15512:2021+A1 (octubre de 2024), UNE-EN 15629 (septiembre de 2009), UNE 58013 (marzo de 2016), UNE 58014 (abril de 2025) y UNE-EN 15635 (marzo de 2010). La UNE-EN 15620 aparece citada en el índice y compendio, pero no se ha localizado su PDF primario en NORMATIVA.zip. Ver el inventario detallado en `normative-library-inventory.md`. Antes de implementar una regla se debe verificar el catálogo oficial, edición, modificaciones, sustituciones, ámbito y fecha de aplicación. No se deben copiar límites numéricos de resúmenes o documentos secundarios.

## 3. Registro de cada requisito

Cada requisito que se implemente debe disponer, como mínimo, de:

| Campo | Descripción |
|---|---|
| ID | Identificador estable, por ejemplo REQ-APR-001 |
| Fuente | Norma, legislación, proyecto o fabricante |
| Edición/fecha | Edición comprobada y fecha de verificación |
| Apartado | Cláusula exacta, si se ha podido comprobar |
| Requisito | Paráfrasis técnica breve; no reproducir texto protegido |
| Aplicabilidad | Sistema, configuración y condiciones cubiertas |
| Implementación | Módulo, función y versión de código |
| Entradas | Magnitudes, unidades y procedencia |
| Prueba | Caso de prueba y resultado esperado |
| Estado | Verificado, pendiente, no aplicable o bloqueado |
| Revisor | Responsable y fecha de revisión |

Si no se encuentra la cláusula o el dato en la fuente primaria, registrar **NO VERIFICADO / NO ENCONTRADO**. No completar por memoria, analogía ni inferencia.

## 4. Estados documentales

- **Verificado vigente:** edición y estado comprobados en fuente oficial.
- **Verificado histórico:** documento sustituido o retirado; se conserva solo para trazabilidad.
- **Pendiente de verificar:** existe en biblioteca, pero no se ha comprobado su estado o alcance.
- **Fabricante vigente:** documento confirmado para un producto/modelo concreto.
- **Fabricante histórico:** documento antiguo o de modelo no confirmado.
- **No utilizable para cálculo:** fuente insuficiente, ilegible, incompleta o sin trazabilidad.

## 5. Separación de clases de información

RackPilot debe distinguir explícitamente:

- **Requisito normativo/legal:** derivado de fuente primaria verificada.
- **Dato de fabricante:** válido solo para el producto y condiciones identificados.
- **Dato de proyecto:** aportado o medido para la instalación.
- **Hipótesis de cálculo:** supuesto explícito que requiere aceptación.
- **Criterio interno:** decisión de software o ingeniería, no atribuida a una norma.
- **Dato pendiente:** falta información para concluir.

## 6. Seguridad y comunicación de resultados

- No mostrar un resultado como cálculo verificado si faltan entradas críticas.
- No convertir estimaciones geométricas o comerciales en capacidades resistentes.
- No extrapolar tablas de cargas entre fabricantes, modelos, perfiles, luces o configuraciones.
- Mostrar unidades, hipótesis, límites de uso, versión del motor y fuentes.
- Separar avisos informativos, comprobaciones no satisfechas y condiciones que bloquean el cálculo.
- No emitir una declaración de conformidad o aptitud para uso automáticamente.

## 7. Control de cambios

Todo cambio en una regla, fórmula, coeficiente, dato de fabricante o interpretación requiere:
1. Identificar la fuente y el requisito afectado.
2. Registrar el motivo y el autor.
3. Añadir o actualizar pruebas.
4. Revisar resultados de referencia y regresión.
5. Versionar el motor y los datos.
6. Mantener el historial de decisiones.

## 8. Límite de esta documentación

Este documento define el método de trabajo de desarrollo. No sustituye la consulta de las normas originales, la revisión por profesional competente ni la validación del diseño de una instalación concreta.

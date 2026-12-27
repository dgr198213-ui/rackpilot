# Inventario de fuentes técnicas identificadas en NORMATIVA.zip

**Estado:** inventario de archivos y metadatos; no es una auditoría de vigencia normativa ni una validación de contenido.  
**Uso:** orientar el desarrollo de RackPilot y señalar qué fuentes primarias deben estar disponibles antes de implementar requisitos o cálculos.  
**Regla:** los archivos originales permanecen fuera del repositorio público. Aquí solo se conservan nombres, identificación y estado de revisión.

## 1. Normas identificadas en el archivo entregado

| Referencia | Archivo localizado | Identificación visible en el documento | Estado para RackPilot |
|---|---|---|---|
| UNE-EN 15512 | `NORMATIVA ACTUALIZADA/UNE-EN_15512=2021+A1=2024.pdf` | UNE-EN 15512:2021+A1, octubre de 2024; versión española de EN 15512:2020+A1:2022 | Fuente primaria localizada. La vigencia y aplicabilidad para cada proyecto deben verificarse antes de codificar requisitos. |
| UNE-EN 15629 | `NORMATIVA ACTUALIZADA/UNE-EN_15629=2009.pdf` | UNE-EN 15629, septiembre de 2009 | Copia localizada; vigencia, modificaciones y sustituciones pendientes de comprobación oficial. |
| UNE 58014 | `NORMATIVA ACTUALIZADA/UNE_58014=2025.pdf` | UNE 58014, abril de 2025 | Copia localizada; verificar alcance, edición aplicable y relación con otros procedimientos de validación. |
| UNE 58013 | `NORMATIVA ACTUALIZADA/UNE_58013=2016.pdf` | UNE 58013, marzo de 2016 | Copia localizada; verificar vigencia y aplicabilidad al procedimiento concreto. |
| UNE-EN 15635 | `01_Normativa_y_NTP/UNE-EN_15635=2010 (Uso y Mantenimiento).pdf` | UNE-EN 15635, marzo de 2010 | Copia histórica/localizada; verificar si existe edición, corrección o sustitución aplicable. |

### Hueco documental prioritario

- **UNE-EN 15620** aparece citada en el índice documental de la biblioteca y en el compendio técnico, pero no se ha localizado un PDF de la norma en el archivo `NORMATIVA.zip`.
- Hasta incorporar y verificar la fuente primaria aplicable, RackPilot no debe implementar tolerancias, deformaciones ni holguras atribuidas a UNE-EN 15620.
- Las referencias secundarias no sustituyen el texto normativo. No se deben trasladar valores numéricos de compendios, informes o resúmenes al motor.

## 2. Documentación técnica de fabricantes identificada

| Archivo | Entidad / sistema indicado por el nombre | Uso limitado admisible en la fase actual |
|---|---|---|
| `EV-001_Mecalux_catalogo_APR.pdf` | Mecalux · APR | Identificación de familias y componentes; los datos de modelo y revisión deben comprobarse. |
| `EV-002_Esnova_catalogo_rack_paletizado.pdf` | Esnova · paletización | Referencia de catálogo; no asignar capacidades sin modelo/configuración exactos y tabla vigente. |
| `EV-003_Record_memoria_producto_MCPP01.pdf` | Record · memoria de producto MCPP01 | Referencia de producto específica; comprobar revisión y alcance antes de vincular a un proyecto. |
| `EV-008_Kimer_catalogo_general.pdf` | Kimer · catálogo general | Identificación de gama; no extrapolar parámetros a productos concretos. |
| `02 TABLA CARGAS CASTELLANO.pdf` | Tablas de cargas, edición/fecha por comprobar | No usar hasta identificar fabricante, gama, modelo, revisión y condiciones completas. |
| Manuales técnicos 2007–2009 | Convencional, compacta, cantiléver, dinámica y otras gamas | Material histórico de referencia; no asumir que describe productos actuales ni usar capacidades sin validación documental. |

## 3. Documentación técnica transversal

- `EV-007_FEM_ERF_Bulletin_02.pdf`: referencia técnica FEM/ERF; revisar el documento y su alcance antes de convertir cualquier método en requisito del motor.
- `EV-005_INSST_NTP_618.pdf`, `EV-006_INSST_NTP_852.pdf`, NTP 298 y NTP 713: documentos preventivos de apoyo. No sustituir normas de diseño ni especificaciones del proyecto.
- `DIN-0931.pdf` y material histórico sectorial: conservar como referencias por identificar; no atribuirles vigencia ni aplicabilidad sin revisión.

## 4. Consecuencias para el desarrollo

1. La primera fase APR puede representar datos geométricos explícitamente introducidos; no necesita inferir límites normativos.
2. La vista geométrica SVG implementada utiliza nombres de alineaciones, bahías, luces libres, cotas de nivel y altura total declaradas. No utiliza tablas de cargas ni coeficientes.
3. No se habilitará el cálculo estructural APR hasta cerrar la identificación de normas aplicables, apartados, acciones, combinaciones, parámetros de fabricante y pruebas de referencia.
4. Cada dato de fabricante deberá quedar asociado a fabricante, familia, modelo, configuración, documento, revisión, página/tabla, unidad y condiciones de aplicación.
5. Los datos históricos, incompletos o de procedencia ambigua permanecen como pendientes y bloquean las comprobaciones que dependan de ellos.

## 5. Derechos y distribución

El inventario no contiene texto normativo, tablas, figuras ni extractos protegidos. La disponibilidad de una copia en la biblioteca no demuestra por sí sola que la licencia permita alojar, reproducir o distribuir su contenido, ni que cubra el acceso de terceros a través de un software comercial. Los documentos originales deben permanecer en el entorno autorizado y cualquier distribución debe ajustarse a las condiciones de su licencia.

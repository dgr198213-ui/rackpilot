# Modelo de datos del módulo APR

**Estado:** propuesta de dominio para APR-0; el espacio de trabajo implementa una primera gestión de alineaciones y bahías; no implementa ni valida cálculo estructural.  
**Relación:** complementa `apr-module-specification.md` y `source-register-and-traceability.md`.

## 1. Objetivo del modelo

Representar una instalación de estantería convencional ajustable para palets como un proyecto editable, reproducible y trazable. El modelo debe separar:

1. geometría del edificio y de la estantería;
2. unidad de carga y condiciones de operación;
3. catálogo de fabricante y componentes;
4. datos del proyecto;
5. fuentes, hipótesis y decisiones;
6. resultados de validaciones y comprobaciones.

No se almacenarán capacidades resistentes derivadas de reglas no verificadas ni se inferirán propiedades ausentes.

## 2. Entidades y relaciones

| Entidad | Propósito | Relación principal |
|---|---|---|
| `Project` | Identidad, emplazamiento, revisión y estado del proyecto | Contiene una o más configuraciones |
| `Warehouse` | Dimensiones y restricciones geométricas del recinto | Pertenece a Project |
| `LoadUnit` | Palet, bulto, masa, dimensiones y distribución de carga | Referenciada por niveles/posiciones |
| `OperatingConditions` | Equipo de manutención, régimen y condiciones de uso | Pertenece a Project/configuración |
| `RackConfiguration` | Sistema APR y parámetros geométricos de una solución | Pertenece a Project |
| `Bay` | Módulo longitudinal entre bastidores | Pertenece a RackConfiguration |
| `Frame` | Bastidor con montantes, diagonales y pies | Referenciado por Bay |
| `BeamLevel` | Nivel de carga y sus largueros | Pertenece a Bay |
| `ComponentDefinition` | Definición de perfil/unión/componente de catálogo | Referenciada por componentes instalados |
| `ManufacturerSource` | Fabricante, documento, modelo, revisión y alcance | Fuente de ComponentDefinition |
| `ProjectComponent` | Instancia de un componente dentro de la configuración | Pertenece a RackConfiguration |
| `SourceRecord` | Documento o evidencia con procedencia y estado | Referenciada por cualquier dato trazable |
| `Assumption` | Hipótesis explícita aceptada o pendiente | Asociada a Project/configuración |
| `ValidationIssue` | Error, advertencia o dato bloqueante | Asociada a entidad y campo |
| `CheckRun` | Ejecución versionada de una comprobación | Pertenece a Project/configuración |
| `CheckResult` | Resultado de una comprobación concreta | Pertenece a CheckRun |

## 3. Convenciones comunes

### 3.1 Identidad y versionado

Toda entidad persistente tendrá:
- `id`: identificador estable (UUID).
- `createdAt` y `updatedAt`: fecha ISO 8601.
- `revision`: entero incremental cuando cambie el contenido relevante.
- `status`: estado de ciclo de vida explícito.

Un proyecto exportado debe incluir `schemaVersion`, `appVersion`, `engineVersion` (si existe motor) y `exportedAt`. Las migraciones de esquema deben ser explícitas; no reinterpretar silenciosamente campos antiguos.

### 3.2 Magnitudes y unidades

- Guardar magnitudes numéricas como número y unidad explícita, no como cadenas con unidades mezcladas.
- Definir unidades canónicas internas: longitud en mm, masa en kg, fuerza en N, tensión en MPa y ángulos en grados, salvo decisión técnica documentada distinta.
- Convertir a unidades de presentación solo en la interfaz.
- Rechazar valores no finitos, unidades desconocidas y conversiones no implementadas.
- No usar valores por defecto para propiedades mecánicas, condiciones de apoyo, uniones o anclajes.

### 3.3 Procedencia de datos

Todo dato que pueda afectar una decisión técnica debe conservar:
- `sourceRecordId` o indicar `origin: "user_input"`;
- `verificationStatus`: `verified`, `pending`, `historical`, `ambiguous`, `not_usable`;
- `verifiedAt` y `verifiedBy`, si está verificado;
- `applicabilityNote` para describir la configuración cubierta.

La procedencia debe estar asociada al dato, no solo al documento completo.

## 4. Campos mínimos por entidad

### Project
- `id`, `name`, `reference`, `client` (opcionales si no se conocen).
- `location`, `createdAt`, `revision`, `status`.
- `description`, `responsible`, `notes`.

### Warehouse
- `internalWidthMm`, `internalLengthMm`, `clearHeightMm`.
- `obstacles[]`: columnas, muelles, puertas, salidas, zonas excluidas; cada una con geometría y procedencia.
- `floorInfo`: solo datos aportados/documentados; no asumir resistencia de losa.
- `sourceRecordIds[]` para planos y levantamientos.

### LoadUnit
- `type`, `lengthMm`, `widthMm`, `heightMm`, `grossMassKg`.
- `loadDistribution`: descripción/representación explícita, sin asumir centro de gravedad.
- `palletType`, `orientation`, `overhangMm` (por lado si se conoce).
- `sourceRecordIds[]`, `verificationStatus`.

### OperatingConditions
- `handlingEquipment`: tipo y modelo si consta.
- `aisleRequirementMm`: dato de fabricante/equipo o dato de proyecto; nunca constante universal.
- `operationProfile`, `environment`, `impactProtection`.
- `sourceRecordIds[]`.

### RackConfiguration
- `systemType: "APR"`.
- `manufacturerId`, `productFamilyId`, `configurationCode`.
- `overallHeightMm`, `rowLengthMm`, `frameDepthMm`, `bayCount`.
- `levels[]`, `frames[]`, `bays[]`.
- `anchorage` y `supportConditions`: estado explícito; valores desconocidos deben permanecer desconocidos.
- `designBasis`: fuentes y edición declarada, sin marcar como verificada hasta cotejo.

### ComponentDefinition / ProjectComponent
- Fabricante, familia, modelo, código de pieza y revisión.
- Tipo de componente: montante, diagonal, larguero, conector, placa base, anclaje u otro.
- Geometría y propiedades mecánicas como magnitudes con unidad y procedencia individual.
- Estado de validación y ámbito de aplicación.
- Instancia/cantidad/ubicación dentro de la configuración.

### SourceRecord
- `id`, `sourceType`: `standard`, `legislation`, `manufacturer`, `project_document`, `inspection`, `user_input`, `internal_criterion`.
- `title`, `publisher`, `reference`, `edition`, `revision`, `publicationDate`.
- `privateLocator`: referencia local privada; no publicar rutas del equipo ni credenciales.
- `sha256`: huella del original cuando se calcule en entorno privado.
- `verificationStatus`, `verifiedAt`, `verifiedBy`, `scopeNote`.

### Assumption / ValidationIssue
- Hipótesis: descripción, razón, autor, estado (`proposed`, `accepted`, `rejected`), fecha y alcance.
- Incidencia: código, severidad (`info`, `warning`, `blocking`), entidad/campo afectado, mensaje y condición para resolverla.

### CheckRun / CheckResult
- `checkId`, `checkVersion`, `engineVersion`, `executedAt`.
- Snapshot de entradas relevantes y referencias de fuente.
- Estado: `not_run`, `blocked`, `informative`, `failed`, `passed`, `review_required`.
- `resultValue` y unidad solo si la comprobación está implementada.
- `limitations[]`, `assumptions[]`, `sourceRecordIds[]`, `testCaseId`.
- No usar `passed` si la entrada crítica está pendiente o el caso queda fuera del dominio validado.

## 5. Estados de datos

| Estado | Significado | Efecto |
|---|---|---|
| `verified` | Fuente y aplicabilidad revisadas | Puede alimentar únicamente funciones dentro del alcance validado |
| `pending` | Falta revisión o evidencia | No usar en comprobaciones resistentes |
| `historical` | Fuente antigua o sustituida | Solo trazabilidad; no alimentar diseño actual sin justificación |
| `ambiguous` | No se identifica producto/configuración de forma unívoca | Bloquear uso técnico |
| `not_usable` | Incompleto, ilegible o sin procedencia suficiente | Excluir del motor |

## 6. Reglas de validación APR-0

1. Dimensiones geométricas mayores que cero y dentro de límites de entrada definidos.
2. Conteos enteros positivos; no aceptar fracciones de bahías, marcos o niveles.
3. No permitir nivel de carga fuera de la altura declarada del sistema.
4. No aceptar una configuración de fabricante sin fabricante, familia y referencia identificables.
5. No aceptar componente de catálogo sin código, revisión/fuente y estado de validación.
6. No convertir una carga por pallet en carga por nivel/bahía sin una distribución geométrica explícita.
7. Si falta información de suelo, anclaje, unión o apoyo, marcar la comprobación estructural como bloqueada.
8. No calcular capacidad por interpolación/extrapolación de tablas en APR-0.
9. Toda modificación de geometría que afecte resultados invalida las ejecuciones anteriores.
10. Importar/exportar debe conservar IDs, unidades, procedencia, hipótesis, estados y versiones.

## 7. Contrato de exportación JSON

La exportación debe ser un paquete de proyecto autocontenido, con datos de catálogo referenciados por ID y snapshot suficiente para reproducir qué datos se utilizaron. No debe contener archivos normativos protegidos salvo que el usuario los adjunte en su entorno privado y su licencia permita ese uso.

Ejemplo esquemático (sin valores técnicos precargados):

```json
{
  "schemaVersion": "0.1.0",
  "app": { "name": "RackPilot", "version": "0.1.0" },
  "project": {
    "id": "uuid",
    "name": "",
    "revision": 1,
    "status": "draft"
  },
  "sources": [],
  "warehouse": {
    "internalWidthMm": null,
    "internalLengthMm": null,
    "clearHeightMm": null,
    "obstacles": []
  },
  "loadUnits": [],
  "operatingConditions": {},
  "rackConfigurations": [],
  "assumptions": [],
  "validationIssues": [],
  "checkRuns": []
}
```

El ejemplo es ilustrativo; los campos nulos no son datos calculables. La aplicación debe validar el esquema y rechazar versiones no soportadas.

## 8. Persistencia y privacidad

Para APR-0 se recomienda persistencia local en el navegador y exportación/importación JSON, sin servidor ni sincronización automática. El usuario debe poder guardar copias versionadas fuera del navegador. Si posteriormente se incorpora nube, debe diseñarse explícitamente aislamiento por usuario, control de acceso, cifrado, copias de seguridad y borrado.

No guardar originales de normas, catálogos con derechos restringidos ni credenciales en el repositorio público. La aplicación puede guardar metadatos y referencias privadas, siempre que no exponga rutas locales ni información sensible.

## 9. Estado funcional observado en la pantalla APR-0

- La interfaz permite mantener varias unidades de carga con dimensiones y masa independientes.
- La configuración APR inicial permite registrar varios niveles de carga.
- La pantalla permite varias alineaciones y bahías con luz libre editable; la vista actual es un esquema organizativo no dimensional, no un plano a escala.
- La persistencia es local al navegador. Si un JSON guardado no supera la validación, se intenta conservar el contenido original en una clave local de recuperación antes de iniciar un proyecto vacío.

## 10. Migración de esquema

- El esquema 0.2.0 incorpora `rows[]` dentro de cada configuración APR y `bays[]` dentro de cada alineación.
- Cada bahía tiene ID, nombre y `clearWidthMm`, que permanece nulo hasta disponer del dato.
- Los proyectos 0.1.0 se migran creando una alineación y el número de bahías indicado previamente; las luces quedan pendientes, nunca se inventan.
- La migración no modifica el JSON original exportado por el usuario; la versión migrada se guarda en el almacenamiento local al cargarse.

## 11. Criterios de aceptación APR-0

- Un proyecto nuevo se crea, edita, guarda, exporta y vuelve a importar.
- El esquema JSON incluye versión y validación automática.
- Las unidades se conservan sin ambigüedad.
- Se puede identificar el origen y estado de cada dato técnico.
- Las incidencias bloqueantes impiden ejecutar comprobaciones dependientes.
- Cambiar geometría o fuentes invalida resultados anteriores afectados.
- No existe cálculo resistente ni indicador de conformidad en esta fase.

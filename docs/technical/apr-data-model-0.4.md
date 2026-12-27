# Modelo de datos APR — esquema 0.4.0

## Objetivo

El esquema 0.4.0 incorpora un despiece técnico preliminar por configuración APR. Su finalidad es preparar una relación de materiales para presupuesto, coordinación y revisión de ingeniería. No es una lista de fabricación ni un modelo de cálculo.

## Registro ProjectComponent

Cada configuración contiene `components[]`. Cada registro conserva:

- `id`: identificador UUID local.
- `category`: `frame_upright`, `frame_bracing`, `beam`, `connector`, `base_plate`, `anchor`, `protector`, `accessory` u `other`.
- `code`: código exacto declarado o vacío si se desconoce.
- `description`: descripción del elemento.
- `manufacturerModel`: referencia de modelo declarada; no se infiere.
- `quantity`: cantidad positiva o `null` mientras esté pendiente.
- `unit`: `ud`, `m`, `set` u `other`.
- `quantityOrigin`: `manual` o `estimated`. `estimated` identifica una cantidad generada por una regla geométrica explícitamente invocada por el usuario; no es un cálculo estructural ni se actualiza automáticamente al editar la geometría. Requiere revisión.
- `location`: ubicación declarada dentro de la configuración.
- `sourceReferenceId`: vínculo opcional a una referencia documental registrada en la misma configuración.
- `notes`: aclaraciones y criterio utilizado para cantidades estimadas.

## Reglas de integridad

1. Las reglas geométricas preliminares deben estar documentadas, versionadas y visibles como estimaciones; no deben presentarse como lista de fabricación ni regla normativa.
2. Una cantidad pendiente permanece como `null`; no se sustituye por cero ni por una cantidad supuesta.
3. Una cantidad estimada debe incluir una nota de criterio.
4. Si se elimina una referencia documental vinculada, la validación debe advertir del vínculo roto.
5. La descripción, código y modelo no se completan mediante inferencias desde el catálogo.
6. El despiece no asigna propiedades resistentes, pesos propios, capacidades, secciones ni compatibilidades.
7. Las unidades se conservan explícitamente. Las unidades `m` y `other` no habilitan cálculos estructurales.
8. La exportación JSON y el expediente imprimible incluyen el despiece y distinguen la cantidad manual de la estimada.

## Migración

- Los esquemas 0.1.0, 0.2.0 y 0.3.0 migran secuencialmente al esquema 0.4.0.
- En la migración 0.3.0 → 0.4.0 se añade `components: []` a cada configuración.
- No se crean componentes ni cantidades por defecto.
- Los datos previos se conservan.

## Límites

El despiece es una captura preliminar para oferta y revisión. No sustituye medición, planos de fabricación, documentación del fabricante, cálculo estructural ni aprobación de ingeniería. El expediente debe conservar esta limitación de forma visible.

## Propuesta geométrica APR — regla RP-GEO-APR-01

La interfaz ofrece una acción explícita para generar o actualizar dos líneas estimadas. No se ejecuta automáticamente al editar la geometría.

### Reglas aplicadas

- Bastidores por alineación: número de bahías de esa alineación + 1.
- Puntales: 2 por bastidor.
- Largueros: 2 por bahía y nivel registrado.

Las líneas generadas se identifican con la etiqueta `[RP-GEO-APR-01]` en sus notas. Al volver a ejecutar la acción, solo se sustituyen las líneas creadas por esta regla; se conservan los componentes añadidos manualmente.

### Supuestos y exclusiones

- Se presupone una disposición APR convencional lineal por alineación.
- Se presupone una pareja de largueros por bahía y nivel.
- La regla no resuelve bastidores compartidos, configuraciones dobles, módulos especiales, niveles de suelo, huecos, túneles, pasos, bastidores de inicio/final especiales ni accesorios.
- No estima diagonales, travesaños, placas base, anclajes, protecciones, calzos, tornillería ni elementos de seguridad.
- No usa dimensiones para inferir referencias comerciales, perfiles, capacidades o propiedades mecánicas.
- Antes de presupuestar, el usuario debe contrastar el resultado con el plano de implantación, la configuración real y la documentación exacta del fabricante.

La cantidad generada se almacena como `quantityOrigin: "estimated"` y se presenta como estimación geométrica/manual. La regla es una ayuda de medición preliminar, no una regla normativa ni una validación de ingeniería.


## Representación geométrica SVG

La vista de planta y los alzados se generan desde `rows`, `bays`, `clearWidthMm`, `levels`, `elevationMm`, `overallHeightMm` y `frameDepthMm`. Las reglas de proporcionalidad, escalado y advertencias se detallan en `apr-drawings-specification.md`. Las vistas no crean ni modifican componentes del despiece y no aportan propiedades resistentes.

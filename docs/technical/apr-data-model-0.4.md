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
- `quantityOrigin`: `manual` o `estimated`. Ambos estados requieren intervención del usuario; `estimated` no significa cálculo automático.
- `location`: ubicación declarada dentro de la configuración.
- `sourceReferenceId`: vínculo opcional a una referencia documental registrada en la misma configuración.
- `notes`: aclaraciones y criterio utilizado para cantidades estimadas.

## Reglas de integridad

1. No generar cantidades a partir del número de bahías, niveles o geometría hasta disponer de reglas de despiece específicas, verificadas y probadas por sistema/fabricante.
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

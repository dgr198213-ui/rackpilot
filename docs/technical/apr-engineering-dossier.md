# APR — Expediente preliminar para ingeniería

## Propósito

El espacio APR debe permitir preparar una definición de instalación suficientemente estructurada para:
- apoyar el diseño y la preparación de ofertas;
- representar una configuración que se aproxime a la instalación prevista;
- transferir datos de forma ordenada al ingeniero responsable;
- reducir la repetición de captura y las ambigüedades entre oferta, diseño y revisión técnica.

El expediente generado por APR-0 es una salida de definición preliminar, no un proyecto de ejecución ni una certificación.

## Flujo documental

1. **Captura de proyecto:** cliente, referencia, emplazamiento y revisión.
2. **Definición de nave:** dimensiones interiores conocidas y restricciones identificadas.
3. **Unidades de carga:** dimensiones y masa por unidad, sin asumir valores ausentes.
4. **Configuración APR:** fabricante/familia/modelo declarados, alineaciones, bahías, luces, niveles, cotas y largueros.
5. **Operación:** equipo de manutención, pasillo requerido y perfil de operación.
6. **Control de calidad de datos:** pendientes y validaciones geométricas visibles.
7. **Transferencia a ingeniería:** expediente imprimible/PDF y archivo JSON editable.

## Contenido mínimo del expediente APR-0

- Identificación del proyecto, cliente, emplazamiento, revisión y estado.
- Dimensiones generales de la nave.
- Tabla de unidades de carga.
- Identificación declarada de fabricante, familia y modelo.
- Geometría disponible de alineaciones, bahías y niveles.
- Condiciones operativas registradas.
- Lista de pendientes y validaciones.
- Aviso de alcance y limitaciones.
- Lista de comprobaciones que debe completar ingeniería.

## Clasificación de información

Cada dato debe tratarse según su procedencia:
- **Dato de proyecto:** aportado por cliente/técnico o medido en emplazamiento.
- **Dato de fabricante:** extraído de documentación exacta del producto y configuración.
- **Dato normativo:** requisito asociado a norma/edición/apartado aplicable.
- **Hipótesis:** supuesto explícito, justificado y sujeto a aceptación.
- **Pendiente:** dato ausente, ambiguo o no verificado.

APR-0 todavía no dispone de un registro de fuente por parámetro o componente. Por tanto, el expediente debe indicar expresamente que la identificación comercial de fabricante/modelo no acredita que sus propiedades resistentes estén documentadas.

## Límites de uso

- Las validaciones geométricas básicas no son comprobaciones resistentes.
- No se calculan perfiles, uniones, pandeo, estabilidad global, placas base, anclajes ni losa.
- No se asignan capacidades de carga desde el nombre del fabricante o familia.
- No se extrapolan tablas entre modelos, revisiones o configuraciones.
- Los datos desconocidos se mantienen como pendientes.
- El expediente no emite conformidad, certificación ni aptitud para uso.
- La revisión, cálculo y firma corresponden al técnico competente que asuma el encargo.

## Siguiente evolución del modelo

Antes de conectar capacidades o fórmulas, ampliar el modelo con entidades trazables:
- fabricante;
- familia y modelo;
- componente y código;
- fuente documental y revisión;
- localización exacta (página, tabla o apartado);
- parámetro, valor, unidad y condiciones;
- estado de verificación, responsable y fecha.

La futura transferencia a ingeniería debe conservar el JSON estructurado junto al informe imprimible, para permitir revisión y corrección sin volver a transcribir los datos.

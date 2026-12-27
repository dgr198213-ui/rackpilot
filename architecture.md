# Arquitectura y dirección visual — RackPilot

## Producto y alcance
RackPilot es un sitio web público en español para explorar diseño de racks de almacén y estimar configuraciones. Es una implementación conceptual con identidad propia, inspirada en la claridad de la referencia, no una réplica ni una representación oficial de RackCity. Las páginas principales cubren inicio, calculadora de posiciones, tipos de racks, capacidad y carga, ejemplos de layouts y comparación de software.

## Diseño

- **Movimiento:** editorial industrial contemporáneo, mezcla de ingeniería clara y software B2B pulido.
- **Principios:** información técnica legible; jerarquía visual rápida; interacción útil sin fricción; advertencias visibles donde una estimación no sustituye el cálculo de ingeniería.
- **Color:** fondo marfil y piedra clara para reducir el aspecto frío del CAD; tinta verde-negra para confianza y lectura; naranja de seguridad como acento distintivo y llamada a la acción; verde salvia para notas y estados de apoyo.
- **Disposición:** composición editorial asimétrica con titulares amplios, visual técnico prominente, secciones que alternan anchuras y paneles ligeros; navegación clara y pie con rutas internas.
- **Elementos distintivos:** marca geométrica de dos montantes y una viga; esquemas de layout en planta y perfiles de rack; pequeños indicadores de medida y etiquetas técnicas.
- **Interacción:** controles de cálculo con entradas directas, resultados que se actualizan al modificar valores, sin fingir precisión de ingeniería; enlaces descriptivos entre contenido relacionado.
- **Movimiento:** transiciones breves y discretas para botones, acordeones y aparición de paneles; respetar `prefers-reduced-motion`.
- **Tipografía:** sistema sans contemporáneo con contraste entre titulares compactos y cuerpo muy legible; sans monoespaciada para medidas y cifras técnicas. Si no están disponibles fuentes externas, utilizar familias del sistema.
- **Esencia de marca:** herramienta práctica para convertir dimensiones del almacén en una primera conversación de diseño; atributos: precisa, accesible, resolutiva.
- **Voz:** directa, profesional y cauta con las cifras. Ejemplos: “Cada metro cuenta. Cada posición también.” y “Empiece con una estimación. Termine con un layout revisado.”
- **Logotipo:** símbolo lineal de dos montantes de rack unidos por una viga, con nodo naranja en la unión, acompañado del wordmark RackPilot.
- **Color de marca:** naranja seguridad `#EF6B3A`.

## Estructura y comportamiento
React con TypeScript, Vite y Wouter, dentro del starter React/Express/tRPC ya instalado. La experiencia pública se mantiene en el cliente: página principal `/`, calculadora `/calculadora`, guía `/tipos-de-racks`, guía `/capacidad-de-carga`, galería `/layouts` y comparación `/software-diseno-almacenes`. La navegación enlaza rutas y actualiza títulos y descripciones por página. El listado de rutas se publica en `public/manus-routes.json`. Sin cuentas, almacenamiento de proyectos ni API externa para este prototipo.

La calculadora realiza una estimación transparente en el navegador con reglas simplificadas basadas en dimensiones introducidas, tipo de rack, pasillo y alturas. Siempre identifica el resultado como preliminar y recomienda validar capacidad, normativa, geometría y ficha del fabricante con un profesional competente.

## Recursos y comprobaciones
Una ilustración original generada para el hero complementa esquemas SVG técnicos creados en código. El CSV se usa como guía de cobertura temática y no como fuente de datos de ingeniería. Ejecutar diagnósticos TypeScript y build, arrancar el comando web declarado por Manus y comprobar respuesta HTTP, rutas principales y manifiesto JSON.
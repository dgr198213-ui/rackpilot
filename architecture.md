# Arquitectura — RackPilot

RackPilot es un sitio estático en español para fabricantes, distribuidores, instaladores y operadores de almacenes. Sus páginas cubren inicio, calculadora preliminar de posiciones, tipos de rack, capacidad, tamaños y especificaciones, ejemplos de layouts y software de diseño.

La aplicación usa React, TypeScript, Vite y Wouter. Se construye como multipágina estática para que cada guía tenga HTML y metadatos descriptivos antes de ejecutar JavaScript. Los archivos de producción se generan en `dist/public/`. No hay backend, autenticación, base de datos, telemetría propia ni claves de API. El contenido gráfico se mantiene local en el repositorio.

El estilo es editorial industrial: fondo marfil, tinta verde oscura y naranja de seguridad, tipografía sans legible y etiquetas monoespaciadas para datos técnicos. La marca emplea un símbolo lineal de dos montantes y una viga. La composición combina esquemas vectoriales con una ilustración local de almacén y llamada a la acción clara.

La calculadora realiza una estimación educativa a partir de dimensiones, tipo de rack y equipo. Expone supuestos y muestra advertencias para evitar que su resultado se confunda con un diseño de ingeniería. Todas las guías deben dejar claro que la capacidad estructural se valida según documentación del fabricante y revisión profesional.

`VITE_BASE_PATH` permite construir el sitio para un prefijo de publicación como `/rackpilot/` en GitHub Pages. El workflow `.github/workflows/pages.yml` construye la aplicación y publica el directorio estático. El mismo build puede alojarse en otros proveedores configurando la ruta base adecuada.
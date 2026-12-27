# RackPilot

Sitio estático en español para explorar sistemas de racks, estimar posiciones de pallets y revisar conceptos de diseño de almacenes. No requiere backend, cuentas, bases de datos, claves de API ni servicios propietarios.

## Requisitos

- Node.js 20.19+ o 22.12+
- pnpm 10

## Ejecutar en local

```sh
pnpm install
pnpm dev
```

Para validar la versión de producción:

```sh
pnpm check
pnpm build
pnpm preview
```

El resultado estático se genera en `dist/public/` y puede alojarse en cualquier hosting compatible con archivos estáticos.

## GitHub Pages

El repositorio incluye un workflow que compila el sitio para su ruta de proyecto y lo publica con GitHub Pages. En GitHub, habilite **Settings → Pages → Build and deployment → GitHub Actions**. El workflow se ejecuta al subir cambios a `main` y publica `dist/public/`.

La calculadora ofrece una estimación preliminar educativa. No sustituye un plano de ingeniería, la ficha del fabricante ni una revisión de seguridad.

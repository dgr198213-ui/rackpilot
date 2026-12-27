import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const routePages = [
  "calculadora",
  "proyecto-apr",
  "implantacion-apr",
  "catalogo",
  "tipos-de-racks",
  "capacidad-de-carga",
  "layouts",
  "software-diseno-almacenes",
];

const input = Object.fromEntries([
  ["main", path.resolve(projectRoot, "client/index.html")],
  ...routePages.map((route) => [`${route}/index`, path.resolve(projectRoot, `client/${route}/index.html`)]),
]);

export default defineConfig({
  base: process.env.VITE_BASE_PATH || "/",
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(projectRoot, "client/src") },
  },
  root: path.resolve(projectRoot, "client"),
  publicDir: path.resolve(projectRoot, "client/public"),
  build: {
    outDir: path.resolve(projectRoot, "dist/public"),
    emptyOutDir: true,
    rollupOptions: { input },
  },
  server: {
    host: "0.0.0.0",
    port: Number(process.env.PORT || 3000),
    strictPort: true,
  },
});

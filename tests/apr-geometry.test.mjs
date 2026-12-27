import test from "node:test";
import assert from "node:assert/strict";
import { rectanglePolygon, polygonsIntersect, polygonWithinBounds } from "../client/src/lib/apr-geometry.js";

test("rectángulo sin giro genera cuatro vértices esperados", () => {
  assert.deepEqual(rectanglePolygon(10, 20, 30, 40), [[10,20],[40,20],[40,60],[10,60]]);
});

test("rotación de 90 grados conserva dimensiones e intercambia proyección", () => {
  const polygon = rectanglePolygon(100, 200, 20, 10, 90);
  assert.ok(polygon);
  const xs = polygon.map(point => point[0]);
  const ys = polygon.map(point => point[1]);
  assert.ok(Math.abs((Math.max(...xs) - Math.min(...xs)) - 10) < 1e-9);
  assert.ok(Math.abs((Math.max(...ys) - Math.min(...ys)) - 20) < 1e-9);
});

test("SAT detecta solape entre rectángulos girados", () => {
  const a = rectanglePolygon(0, 0, 100, 40, 35);
  const b = rectanglePolygon(45, 10, 80, 30, -20);
  assert.ok(a && b && polygonsIntersect(a, b));
});

test("SAT descarta rectángulos separados", () => {
  const a = rectanglePolygon(0, 0, 10, 10);
  const b = rectanglePolygon(20, 0, 10, 10);
  assert.ok(a && b && !polygonsIntersect(a, b));
});

test("el contacto de bordes se trata conservadoramente como intersección", () => {
  const a = rectanglePolygon(0, 0, 10, 10);
  const b = rectanglePolygon(10, 0, 10, 10);
  assert.ok(a && b && polygonsIntersect(a, b));
});

test("comprueba correctamente límites de nave para una huella girada", () => {
  const inside = rectanglePolygon(20, 20, 20, 10, 45);
  const outside = rectanglePolygon(0, 0, 20, 10, 45);
  assert.ok(inside && outside);
  assert.equal(polygonWithinBounds(inside, 100, 100), true);
  assert.equal(polygonWithinBounds(outside, 100, 100), false);
});

test("rechaza dimensiones inválidas, NaN e infinito", () => {
  assert.equal(rectanglePolygon(0, 0, 0, 10), null);
  assert.equal(rectanglePolygon(0, 0, 10, -1), null);
  assert.equal(rectanglePolygon(Number.NaN, 0, 10, 10), null);
  assert.equal(rectanglePolygon(0, 0, Number.POSITIVE_INFINITY, 10), null);
});

test("no declara dentro un polígono cuando faltan límites válidos", () => {
  const polygon = rectanglePolygon(1, 1, 2, 2);
  assert.ok(polygon);
  assert.equal(polygonWithinBounds(polygon, 0, 100), false);
  assert.equal(polygonWithinBounds(polygon, 100, Number.NaN), false);
});

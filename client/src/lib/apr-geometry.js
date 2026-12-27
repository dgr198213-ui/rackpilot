/**
 * Geometría plana para la implantación APR.
 * Un contacto entre bordes se considera intersección conservadora.
 */
export function rectanglePolygon(x, y, width, depth, angleDeg = 0) {
  const values = [x, y, width, depth, angleDeg];
  if (!values.every(Number.isFinite) || width <= 0 || depth <= 0) return null;
  const radians = angleDeg * Math.PI / 180;
  const cosine = Math.cos(radians);
  const sine = Math.sin(radians);
  return [[0, 0], [width, 0], [width, depth], [0, depth]].map(([px, py]) => [
    x + px * cosine - py * sine,
    y + px * sine + py * cosine
  ]);
}

function validPolygon(polygon) {
  return Array.isArray(polygon) && polygon.length >= 3 &&
    polygon.every(point => Array.isArray(point) && point.length === 2 && point.every(Number.isFinite));
}

function projection(polygon, axis) {
  const values = polygon.map(([x, y]) => x * axis[0] + y * axis[1]);
  return [Math.min(...values), Math.max(...values)];
}

function separatingAxes(polygon) {
  return polygon.map((point, index) => {
    const next = polygon[(index + 1) % polygon.length];
    const dx = next[0] - point[0];
    const dy = next[1] - point[1];
    const edgeLength = Math.hypot(dx, dy);
    return edgeLength > 1e-12 ? [-dy / edgeLength, dx / edgeLength] : null;
  }).filter(axis => axis !== null);
}

/**
 * SAT para polígonos convexos. El contacto de bordes/vértices cuenta como
 * intersección (margen numérico 1e-7 en las unidades de proyección).
 */
export function polygonsIntersect(left, right) {
  if (!validPolygon(left) || !validPolygon(right)) return false;
  const axes = [...separatingAxes(left), ...separatingAxes(right)];
  if (axes.length === 0) return false;
  return axes.every(axis => {
    const [leftMin, leftMax] = projection(left, axis);
    const [rightMin, rightMax] = projection(right, axis);
    return leftMax >= rightMin - 1e-7 && rightMax >= leftMin - 1e-7;
  });
}

export function polygonWithinBounds(polygon, width, length, tolerance = 1e-7) {
  if (!validPolygon(polygon) || !Number.isFinite(width) || !Number.isFinite(length) ||
      width <= 0 || length <= 0 || !Number.isFinite(tolerance) || tolerance < 0) return false;
  return polygon.every(([x, y]) =>
    x >= -tolerance && y >= -tolerance &&
    x <= width + tolerance && y <= length + tolerance
  );
}

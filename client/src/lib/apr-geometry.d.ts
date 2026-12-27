export type Point2D = [number, number];
export function rectanglePolygon(x: number, y: number, width: number, depth: number, angleDeg?: number): Point2D[] | null;
export function polygonsIntersect(left: Point2D[], right: Point2D[]): boolean;
export function polygonWithinBounds(polygon: Point2D[], width: number, length: number, tolerance?: number): boolean;

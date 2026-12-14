import { parseInput } from "../../util/parse-input";

type Point = { x: number; y: number };
const map = parseInput((l) => l.split(""));
const rows = map.length;
const cols = map[0].length;
const dim = Math.max(rows, cols);

const isTree = (p: Point) => map[p.y]?.[p.x] === "#";
const fromPoint = (p: Point, delta: Partial<Point>): Point => ({
  x: p.x + (delta.x ?? 0),
  y: p.y + (delta.y ?? 0),
});
const isSquare = (p: Point, side: number, rotation: number) => {
  if (side <= 0) return false;
  if (!isTree(p)) return false;

  return (
    // top right
    isTree(fromPoint(p, { x: side - rotation, y: rotation })) &&
    // bottom right
    isTree(fromPoint(p, { x: side - 2 * rotation, y: side })) &&
    // bottom left
    isTree(fromPoint(p, { x: -rotation, y: side - rotation }))
  );
};

const countSquares = (p: Point) => {
  let count = 0;
  for (let side = 1; side <= dim; side++) {
    for (let rotation = 0; rotation < side; rotation++) {
      count += isSquare(p, side, rotation) ? 1 : 0;
    }
  }

  return count;
};

console.log(
  map.reduce(
    (total, row, r) =>
      total +
      row.reduce((rTotal, _, c) => rTotal + countSquares({ x: c, y: r }), 0),
    0,
  ),
);

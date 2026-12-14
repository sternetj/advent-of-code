import { parseInput } from "../../util/parse-input";

type Point = { x: number; y: number };
const map = parseInput((l) => l.split(""));
const rows = map.length;
const cols = map[0].length;

const isTree = (p: Point) => map[p.y]?.[p.x] === "#";
const fromPoint = (p: Point, delta: Partial<Point>): Point => ({
  x: p.x + (delta.x ?? 0),
  y: p.y + (delta.y ?? 0),
});
const isSquare = (p: Point, side: number) =>
  side > 0 &&
  isTree(p) &&
  isTree(fromPoint(p, { x: side })) &&
  isTree(fromPoint(p, { y: side })) &&
  isTree(fromPoint(p, { x: side, y: side }));

const countSquares = (p: Point) => {
  const dim = Math.min(cols - p.x, rows - p.y);
  let count = 0;
  for (let side = 1; side <= dim; side++) {
    count += isSquare(p, side) ? 1 : 0;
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

import { parseInput } from "../../util/parse-input";

const instructions = parseInput((l) => {
  const [node, neighbors] = l.split("-");
  return { node, neighbors: neighbors.split(",") };
});

const map: Record<string, string[]> = {};

for (const inst of instructions) {
  map[inst.node] ??= [];
  map[inst.node].push(...inst.neighbors);
  for (const neighbor of inst.neighbors) {
    map[neighbor] ??= [];
    map[neighbor].push(inst.node);
  }
}

const corner = Object.keys(map).find((cell) => map[cell].length === 2);
const edges = Object.keys(map).filter((n) => map[n].length <= 3);
const maxDim = edges.length / 4;
const grid: string[][] = [];
const seen: Record<string, true> = {};

let next = corner;
for (let y = 0; y <= maxDim; y++) {
  for (let x = 0; x <= maxDim; x++) {
    grid[y] ??= [];
    grid[y][x] = next;
    seen[next] = true;

    map[grid[y][x]] = map[grid[y][x]].filter((v) => !seen[v]);

    const above = grid[y - 1]?.[x + 1];
    next = map[grid[y][x]].find((v) => {
      const neighbors = map[v];
      return above === undefined && y === 0
        ? map[v].length <= 3 && !seen[v]
        : neighbors.includes(above);
    });
    map[grid[y][x]] = map[grid[y][x]].filter((v) => v !== next);
  }
  next = map[grid[y][0]].pop();
}

console.log(+grid[maxDim / 2][maxDim / 2]);

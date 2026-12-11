import { parseInput } from "../../util/parse-input";

const input = parseInput(Number);
const inventory: Record<number, number> = {};

input.forEach((v) => (inventory[v] = (inventory[v] ?? 0) + 1));

const parts = Object.entries(inventory).sort(([_, ac], [__, bc]) => ac - bc);

const result = parts.slice(0, 3).reduce((p, [v]) => p * Number(v), 1);

console.log(result);

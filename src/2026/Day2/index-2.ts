import { parseInput } from "../../util/parse-input";

const inputs = parseInput((l) => l.split(""));
const parts = ["r", "o", "y", "g", "b", "v"] as const;
const map = "roygbvroygbv";
type Key = (typeof parts)[number];

console.log(
  inputs.map((instructions) => {
    let current: Key = "r";
    const counts: Partial<Record<Key, number>> = {};

    instructions.forEach((i) => {
      counts[i] ??= 0;
      counts[i]++;
    });

    let total = 0;

    while (Object.keys(counts).length > 0) {
      const [{ k: next, distance }] = Object.keys(counts)
        .map((k) => {
          const distance = map.slice(map.indexOf(current) + 1).indexOf(k) + 1;
          return { k, distance };
        })
        .sort((a, b) => b.distance - a.distance);

      total += distance + (counts[next] - 1) * 6;
      current = next as Key;
      delete counts[next];
    }

    return total;
  }),
);

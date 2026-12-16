import { parseInput } from "../../util/parse-input";

const [instructions] = parseInput((l) => l.split(" "));

const nextDisplayValue = (current: number, inst: string) => {
  const nextVal = () => {
    if (inst.startsWith("[*")) {
      return current * Number(inst.slice(2, -1));
    } else if (inst.startsWith("[/")) {
      return Math.floor(current / Number(inst.slice(2, -1)));
    } else if (inst.includes("->")) {
      const [_, a, b] = inst.match(/\[(\d+)->(\d+)\]/);
      return current.toString().replaceAll(a, b);
    } else if (inst === "[oct]") {
      return current.toString(8);
    } else if (inst === "[bksp]") {
      return current.toString().slice(0, -1) || 0;
    } else {
      return `${current || ""}${inst.slice(1, -1)}`;
    }
  };

  return Number(nextVal());
};

const nums = new Set<number>();
for (const key1 of instructions) {
  for (const key2 of instructions) {
    for (const key3 of instructions) {
      nums.add(
        nextDisplayValue(
          nextDisplayValue(nextDisplayValue(0, key1), key2),
          key3,
        ),
      );
    }
  }
}

console.log([...nums].reduce((t, v) => t + v, 0));

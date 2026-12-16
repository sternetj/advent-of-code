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
const numByInst = new Set<string>();

const findAll = () => {
  const toProcess = [0];

  while (toProcess.length) {
    const current = toProcess.shift();
    for (const instruction of instructions) {
      const key = `${instruction}|${current}`;
      if (numByInst.has(key)) continue;
      numByInst.add(key);

      let next = nextDisplayValue(current, instruction);
      if (next.toString().length > 4) {
        next = current;
      }
      nums.add(next);
      toProcess.push(next);
    }
  }
};

findAll();

console.log([...nums].reduce((t, v) => t + v, 0));

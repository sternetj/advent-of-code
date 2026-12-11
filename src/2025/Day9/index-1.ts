import { parseInput } from "../../util/parse-input";

const input = parseInput((l) => l.split(",").map(Number));

let maxArea = 0;
for (let aIndex = 0; aIndex < input.length; aIndex++) {
  for (let bIndex = aIndex + 1; bIndex < input.length; bIndex++) {
    const [x1, y1] = input[aIndex];
    const [x2, y2] = input[bIndex];
    const area = (Math.abs(x1 - x2) + 1) * (Math.abs(y1 - y2) + 1);
    maxArea = Math.max(maxArea, area);
  }
}

console.log(maxArea);

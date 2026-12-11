import { parseInput } from "../../util/parse-input";

const inputs = parseInput((l) => l.split(""));
const map = "roygbvroygbv";

console.log(
  inputs.map((instructions) => {
    let ci = 0;
    let distance = 0;

    instructions.forEach((next) => {
      distance += map.slice(ci + 1).indexOf(next) + 1;
      ci = map.indexOf(next);
    });

    return distance;
  }),
);

import { parseInput } from "../../util/parse-input";

const input = parseInput((l) => {
  const parts = l.split(" ");
  const goal = parts[0].slice(1, -1).replace(/#/g, "1").replace(/\./g, "0");
  const value = 0;
  const buttons = parts.slice(1, -1).map((v) => {
    const nums = v.slice(1, -1).split(",").map(Number);
    const buttonVal = new Array(goal.length).fill("0");
    nums.forEach((num) => (buttonVal[num] = "1"));
    return parseInt(buttonVal.join(""), 2);
  });

  return {
    goal: parseInt(goal, 2),
    value,
    buttons,
  };
});

let presses: number[] = [];
let i = 1;
for (const set of input) {
  console.log("Processing " + i++ + " of " + input.length);
  let toProcess = set.buttons.map((button) => ({
    steps: 0,
    button,
    currentVal: set.value,
  }));

  let currentSteps = -1;
  while (toProcess.length) {
    const { steps, button, currentVal } = toProcess.shift();
    if (currentVal === set.goal) {
      currentSteps = steps;
      break;
    }
    for (const nextButton of set.buttons) {
      if (nextButton !== button) {
        toProcess.push({
          steps: steps + 1,
          button: nextButton,
          currentVal: currentVal ^ button,
        });
      }
    }

    const dupes = {};
    toProcess = toProcess.filter(({ steps, currentVal, button }) => {
      const k = `${currentVal}-${button}-${steps}`;
      if (dupes[k]) return false;
      return (dupes[k] = true);
    });
  }

  presses.push(currentSteps);
}

console.log(presses.reduce((t, v) => t + v, 0));

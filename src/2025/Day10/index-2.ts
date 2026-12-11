import { parseInput } from "../../util/parse-input";

const input = parseInput((l) => {
  const parts = l.split(" ");
  const goal = parts.at(-1).slice(1, -1).split(",").map(Number);
  const value = goal.map(() => 0);
  const buttons = parts.slice(1, -1).map((v) => {
    const nums = v.slice(1, -1).split(",").map(Number);
    const buttonVal = new Array<number>(goal.length).fill(0);
    nums.forEach((num) => (buttonVal[num] = 1));
    return {
      val: buttonVal,
      key: v,
    };
  });

  const smallest = goal
    .slice(0)
    .map((value, index) => ({ value, index }))
    .sort((a, b) => a.value - b.value);

  return {
    goal,
    goalKey: goal.join(","),
    value,
    buttons,
    smallest,
  };
});

console.dir(input, { depth: null });

let presses: number[] = [];
let i = 1;
for (const set of input.slice(0, 1)) {
  console.log("Processing " + i++ + " of " + input.length);
  let toProcess = set.buttons.map((button) => ({
    steps: 0,
    button,
    currentVal: set.value,
    smallest: set.smallest.slice(),
    path: [button],
  }));

  let currentSteps = -1;
  while (toProcess.length) {
    const { steps, button, currentVal, smallest, path } = toProcess.shift();
    if (currentVal.join(",") === set.goalKey) {
      currentSteps = steps;
      console.dir(path, { depth: null });
      break;
    }

    console.log(smallest, currentVal, set.goal);
    let smallestIndex = smallest[0]?.index;
    while (
      smallest.length &&
      currentVal[smallestIndex] === set.goal[smallestIndex]
    ) {
      smallest.shift();
      smallestIndex = smallest[0]?.index;
    }

    const buttonsToConsider = set.buttons.filter((b) => b.val[smallestIndex]);
    console.dir(buttonsToConsider, { depth: null });
    console.dir(toProcess, { dept: null });

    for (const nextButton of buttonsToConsider) {
      toProcess.push({
        steps: steps + 1,
        button: nextButton,
        currentVal: currentVal.map((v, vi) => v + button.val[vi]),
        smallest: smallest.slice(),
        path: path.concat(nextButton),
      });
    }
    console.dir(toProcess, { dept: null });
    const dupes = {};
    toProcess = toProcess.filter(({ steps, currentVal, button }) => {
      const invalid = set.goal.every((v, vi) => currentVal[vi] > v);
      if (invalid) return false;

      const k = `${currentVal}-${button.key}-${steps}`;
      if (dupes[k]) return false;
      return (dupes[k] = true);
    });
    console.dir(toProcess, { dept: null });
  }

  if (currentSteps === -1) throw new Error("Invalid");

  presses.push(currentSteps);
}

console.log(presses.reduce((t, v) => t + v, 0));

import { parseInput } from "../../util/parse-input";

const reds = parseInput((l) => l.split(",").map(Number));

const minX = Math.min(...reds.map(([x]) => x));
const minY = Math.min(...reds.map(([, y]) => y));
const maxX = Math.max(...reds.map(([x]) => x));
const maxY = Math.max(...reds.map(([, y]) => y));

const filled = Object.fromEntries(reds.map(([x, y]) => [`${x},${y}`, "#"]));
const key = (a, b) => `${a},${b}`;

for (let index = 0; index < reds.length; index++) {
  const [x1, y1] = reds[index];
  const [x2, y2] = reds[(index + 1) % reds.length];
  for (let y = Math.min(y1, y2) + 1; y < Math.max(y1, y2); y++) {
    filled[key(x1, y)] = "X";
  }
}

const areas: { area: number; points: number[][] }[] = [];
for (let aIndex = 0; aIndex < reds.length; aIndex++) {
  for (let bIndex = aIndex + 1; bIndex < reds.length; bIndex++) {
    const [x1, y1] = reds[aIndex];
    const [x2, y2] = reds[bIndex];
    const area = (Math.abs(x1 - x2) + 1) * (Math.abs(y1 - y2) + 1);
    areas.push({ area, points: [reds[aIndex], reds[bIndex]] });
  }
}

areas.sort((a, b) => b.area - a.area);

const validRanges: Record<number, number[][]> = {};

const fillY = (dy: number) => {
  if (!!validRanges[dy]) return;

  validRanges[dy] = [];
  let isInside = false;
  let nextRange = [];
  // console.log(dy, maxY);
  for (let dx = minX; dx <= maxX; dx++) {
    const cellValue = filled[key(dx, dy)];
    let ddx = dx;
    let isFinal = false;
    if (cellValue === "#" && isInside) {
      while (filled[key(ddx, dy)] !== "X" && ddx++ < maxX + 1) {}
      isFinal = ddx === maxX + 1;
    }
    if (cellValue === "X" || isFinal || (cellValue === "#" && !isInside)) {
      nextRange[Math.min(1, nextRange.length)] = dx;
      isInside = !isInside;

      if (!isInside) {
        validRanges[dy].push(nextRange);
        nextRange = [];
      }
    } else {
      if (isInside) {
        nextRange[1] = dx;
      }
    }
  }
};

const isFilled = (x: number, y: number) => {
  fillY(y);
  return validRanges[y].some(([startX, endX]) => startX <= x && x <= endX);
};

let maxArea = 0;
let i = 1;
for (const { area, points } of areas) {
  process.stdout.clearLine(0);
  process.stdout.cursorTo(0);
  const pct = i / areas.length;
  process.stdout.write(
    `Progress: [${new Array(Math.round(pct * 10))
      .fill("█")
      .join("")}${new Array(Math.round((1 - pct) * 10))
      .fill("_")
      .join("")}] ${i}/${areas.length} ${Math.round(pct * 10000) / 100}%`,
  );
  i++;

  const [[x1, y1], [x2, y2]] = points;
  maxArea = area;
  const yStart = Math.min(y1, y2);
  const yEnd = Math.max(y1, y2);
  const xStart = Math.min(x1, x2);
  const xEnd = Math.max(x1, x2);
  let allGreenAndRed = true;
  for (let y = yStart; y <= yEnd; y++) {
    if (!allGreenAndRed) break;
    for (let x = xStart; x <= xEnd; x++) {
      if (!isFilled(x, y)) {
        allGreenAndRed = false;
        break;
      }
    }
  }
  if (allGreenAndRed) break;
}

console.log("");
console.log(maxArea);
// console.log(validRanges);

// 8351136 too low

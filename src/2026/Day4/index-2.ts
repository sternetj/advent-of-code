import { parseInput } from "../../util/parse-input";

const barcode = parseInput((l) => l.replaceAll(/\?/g, ".")).join("");

const patternCouldMatchBarcode = (pattern: string, index: number) => {
  for (let i = index; i < barcode.length; i += pattern.length) {
    if (barcode[i] !== pattern[index] && barcode[i] !== ".") return false;
  }

  return true;
};

const required = new Set(barcode.split(""));
required.delete(".");
const keys = [...required];

for (let length = 1; length < barcode.length; length++) {
  const patternParts = [];

  const basePattern = "".padStart(length, ".").split("");

  for (let i = 0; i < length; i++) {
    patternParts[i] ??= [];

    for (const key of keys) {
      const pattern = basePattern.slice();
      pattern[i] = key;

      if (patternCouldMatchBarcode(pattern.join(""), i)) {
        patternParts[i].push(key);
      }
    }

    if (!patternParts[i].length) break;
  }

  if (patternParts.every((e) => !!e.length)) {
    console.log(length);
    break;
  }
}

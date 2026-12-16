import { parseInput } from "../../util/parse-input";

const barcodes = parseInput((l) => l.replaceAll(/\?/g, "."));

const patternMatchesBarcode = (pattern: string, barcode: string) =>
  "".padStart(barcode.length, pattern).match(barcode);

const findPattern = (barcode: string, keys: string[]) => {
  const patterns = [""];
  while (patterns.length) {
    const pattern = patterns.shift();
    if (pattern.length > barcode.length) break;
    if (patternMatchesBarcode(pattern, barcode)) return pattern;

    patterns.push(...keys.map((key) => pattern + key));
  }

  return "";
};

console.log(
  barcodes.reduce((total, barcode) => {
    const required = new Set(barcode.split(""));
    required.delete(".");
    const keys = [...required];

    if (!keys.length) return total + 1;

    const pattern = findPattern(barcode, keys);

    if (!pattern.length) {
      throw new Error(`Could not find a pattern for barcode ${barcode}`);
    }

    return total + pattern.length;
  }, 0),
);

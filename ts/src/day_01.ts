import * as fs from "fs";
import * as path from "path";

const filePath = path.join(import.meta.dirname, "../../common/01/input.txt");
const file = fs.readFileSync(filePath, "utf-8").trimEnd();

const countMap = new Map<string, number>();
for (const id of file.split("\n")) {
  countMap.set(id, (countMap.get(id) ?? 0) + 1);
}

function isGreater(val1: number, val2: number) {
  return val1 > val2;
}

function isLess(val1: number, val2: number) {
  return val1 < val2;
}

interface Entry {
  id: string;
  count: number;
}

function maybePut(
  candidate: Entry,
  compareType: "mostCommon" | "leastCommon",
  results: Entry[],
) {
  const { id, count } = candidate;

  const compare = compareType === "mostCommon" ? isGreater : isLess;

  if (compare(count, results[0]!.count)) {
    results.pop();
    results.unshift({ id, count });
  } else if (compare(count, results[1]!.count)) {
    results.pop();
    results.splice(1, 0, { id, count });
  } else if (compare(count, results[2]!.count)) {
    results.pop();
    results.push({ id, count });
  }
}

const mostCommonPlaceholder = { id: "", count: 0 };
const mostCommons: Entry[] = new Array(3).fill(mostCommonPlaceholder);

const leastCommonPlaceholder = { id: "", count: +Infinity };
const leastCommons: Entry[] = new Array(3).fill(leastCommonPlaceholder);

for (const [id, count] of countMap.entries()) {
  maybePut({ id, count }, "mostCommon", mostCommons);
  maybePut({ id, count }, "leastCommon", leastCommons);
}

function calculateResult(results: Entry[]) {
  let result = 1;
  results.forEach((entry) => (result *= Number(entry.id)));
  return result;
}

const mostCommonResult = calculateResult(mostCommons);

console.log(mostCommonResult);
console.assert(mostCommonResult === 329571312);

const leastCommonResult = calculateResult(leastCommons);

console.log(leastCommonResult);
console.assert(leastCommonResult === 158870400);

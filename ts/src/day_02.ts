import * as fs from "fs";
import * as path from "path";

const filePath = path.join(import.meta.dirname, "../../common/02/input.txt");
const file = fs.readFileSync(filePath, "utf-8").split("");

const PATTERN = "roygbv";

function getCurrentWaypoint(distance: number) {
  return PATTERN[distance % PATTERN.length];
}

function getDistance(program: string[]) {
  let distance = 0;
  program.map((nextWaypoint) => {
    distance++;
    while (getCurrentWaypoint(distance) !== nextWaypoint) {
      distance++;
    }
  });
  return distance;
}

const distance = getDistance(file);
console.log(distance);
console.assert(distance === 3930);

function getRearrangedDistance(program: string[]) {
  const countMap = new Map<string, number>();
  for (const wp of file) {
    countMap.set(wp, (countMap.get(wp) ?? 0) + 1);
  }

  let distance = 0;

  function getBestNext(current: string) {
    let i = 0;
    while (i < PATTERN.length) {
      const candidate = PATTERN.at(PATTERN.indexOf(current) - i)!;
      const candidateCount = countMap.get(candidate)!;
      if (candidateCount > 0) {
        countMap.set(candidate, candidateCount - 1);
        distance += PATTERN.length - i;
        return candidate;
      }
      i++;
    }
    return null;
  }

  let current: string | null = program[0] ?? null;

  while (current) {
    current = getBestNext(current);
  }

  return distance;
}

const rearrangedDistance = getRearrangedDistance(file);
console.log(rearrangedDistance);
console.assert(rearrangedDistance === 6433);

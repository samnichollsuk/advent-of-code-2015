import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const day = Number(process.argv[2]);
if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.error("Usage: bun run new <day 1-25>");
  process.exit(1);
}

const name = `day${String(day).padStart(2, "0")}`;
const dir = join(import.meta.dir, "..", "days", name);

if (existsSync(dir)) {
  console.error(`${name} already exists`);
  process.exit(1);
}

mkdirSync(dir, { recursive: true });

writeFileSync(join(dir, "input.txt"), "");

writeFileSync(
  join(dir, "solution.ts"),
  `// https://adventofcode.com/2015/day/${day}

export function part1(input: string): number {
  return 0;
}

export function part2(input: string): number {
  return 0;
}
`,
);

writeFileSync(
  join(dir, "solution.test.ts"),
  `import { describe, expect, it } from "bun:test";
import { part1, part2 } from "./solution.ts";

describe("${name}", () => {
  describe("part 1", () => {
    it.todo("solves the examples");
  });

  describe("part 2", () => {
    it.todo("solves the examples");
  });
});
`,
);

console.log(`Created days/${name}/ — paste your puzzle input into input.txt`);

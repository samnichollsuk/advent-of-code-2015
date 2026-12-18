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

const input = await Bun.file(\`\${import.meta.dir}/input.txt\`).text();

// Once you have an answer, change it.todo to it and replace 0 with the answer.
describe("${name}", () => {
  it.todo("part 1", () => {
    expect(part1(input)).toBe(0);
  });

  it.todo("part 2", () => {
    expect(part2(input)).toBe(0);
  });
});
`,
);

console.log(`Created days/${name}/ — paste your puzzle input into input.txt`);

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const day = Number(process.argv[2]);
if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.error("Usage: bun run solve <day 1-25>");
  process.exit(1);
}

const name = `day${String(day).padStart(2, "0")}`;
const dir = join(import.meta.dir, "..", "days", name);

if (!existsSync(dir)) {
  console.error(`days/${name} doesn't exist yet — run: bun run new ${day}`);
  process.exit(1);
}

const input = readFileSync(join(dir, "input.txt"), "utf8").trimEnd();
const { part1, part2 } = await import(join(dir, "solution.ts"));

console.log(`Day ${day}`);
console.log("  Part 1:", part1(input));
console.log("  Part 2:", part2(input));

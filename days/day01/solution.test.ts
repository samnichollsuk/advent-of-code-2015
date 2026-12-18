import { describe, expect, it } from "bun:test";
import { part1, part2 } from "./solution.ts";

const input = await Bun.file(`${import.meta.dir}/input.txt`).text();

describe("day01", () => {
  it("part 1", () => {
    expect(part1(input)).toBe(280);
  });

  it("part 2", () => {
    expect(part2(input)).toBe(1797);
  });
});

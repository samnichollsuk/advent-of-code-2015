# Advent of Code 2015

Solutions to [Advent of Code 2015](https://adventofcode.com/2015) in TypeScript.

Each day lives in `days/dayNN/`:

- `input.txt` — your puzzle input
- `solution.ts` — exports `part1(input)` and `part2(input)`
- `solution.test.ts` — tests (usually the puzzle's worked examples)

## Usage

```bash
bun install
bun run new 2       # scaffold days/day02
bun run solve 2     # run day 2 against its input.txt
bun test            # run all tests
bun test day02      # run one day's tests
bun test --watch    # re-run tests on save
bun run typecheck   # strict type-check with tsc
```

Runs TypeScript directly with [Bun](https://bun.sh); tests use Bun's built-in `bun:test` runner.

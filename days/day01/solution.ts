export function part1(input: string): number {
  let floor = 0;
  for (const char of input) {
    if (char === "(") floor++;
    else if (char === ")") floor--;
  }
  return floor;
}

export function part2(input: string): number {
  let floor = 0;
  for (let i = 0; i < input.length; i++) {
    if (input[i] === "(") floor++;
    else if (input[i] === ")") floor--;
    if (floor === -1) return i + 1;
  }
  return -1;
}

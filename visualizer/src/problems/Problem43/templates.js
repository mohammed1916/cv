// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the digit-array method: multiply every digit pair into a fixed-size cell array, then settle carries once.

const SIMILAR = [
  { number: 415, title: 'Add Strings', relation: 'variation_of', pattern: 'the same digit-by-digit walk from the right, but with addition and a single carry' },
  { number: 2, title: 'Add Two Numbers', relation: 'similar_to', pattern: 'two numbers held as digit lists, added from the least significant end with a carry' },
  { number: 66, title: 'Plus One', relation: 'similar_to', pattern: 'a digit array carried from the right, growing by one cell only when the carry escapes' },
];

const CODE = `def multiply(num1, num2):
    if num1 == "0" or num2 == "0":
        return "0"
    m, n = len(num1), len(num2)
    cells = [0] * (m + n)
    for i in range(m - 1, -1, -1):
        for j in range(n - 1, -1, -1):
            product = int(num1[i]) * int(num2[j])
            low, high = i + j + 1, i + j
            total = product + cells[low]
            cells[low] = total % 10
            cells[high] += total // 10
    start = 0
    while start < len(cells) - 1 and cells[start] == 0:
        start += 1
    return "".join(str(d) for d in cells[start:])
`;

export const template = {
  category: 'Math',
  pattern: 'Digit-pair products into positional cells',
  templateName: 'digit-pair-positional-cells',
  title: 'Multiply strings',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Base or radix', text: 'Change the digit value and the carry divisor (for example, base 2 or base 16); the cell indexes and the settle step stay the same.' },
    { name: 'Signed inputs', text: 'Read the sign first, multiply the absolute values with this routine, then restore the sign of the result.' },
    { name: 'Very long results', text: 'Keep the cells as a list and join once at the end, so the work avoids repeated string concatenation.' },
  ],
  patterns: [
    { name: 'Fixed-size cell array', text: 'A product of an m-digit and an n-digit number fits in m + n cells, so every partial product has a known place to land.' },
    { name: 'Two cells per pair', text: 'Digit pair (i, j) always lands in cells i + j and i + j + 1, so the tens part and the ones part are placed without searching.' },
    { name: 'Carry settled into the left cell', text: 'Each pair adds its ones into the lower cell and pushes its tens into the cell to the left, which keeps every cell a single digit when the work is done.' },
  ],
};

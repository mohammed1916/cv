// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Use the set bits of num2 as a budget, match num1 from the top, then fill the lowest free positions.

const SIMILAR = [
  { number: 191, title: 'Number of 1 Bits', relation: 'similar_to', pattern: 'count set bits' },
  { number: 476, title: 'Number Complement', relation: 'similar_to', pattern: 'bit by bit decisions' },
  { number: 1009, title: 'Complement of Base 10 Integer', relation: 'similar_to', pattern: 'walk bits from one end' },
];

const CODE = `need = popcount(num2)
result = 0
for bit in range(10, -1, -1):          # top bit first
    if need and (num1 >> bit) & 1:
        result |= 1 << bit
        need -= 1
for bit in range(0, 11):               # fill the lowest free bits
    if need and not (result >> bit) & 1:
        result |= 1 << bit
        need -= 1
return result
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Greedy bits from the top',
  templateName: 'top-bit-greedy',
  title: 'Minimize XOR',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Bit count', text: 'Target count comes from num2.' },
    { name: 'Range', text: 'Values stay in the small bit range of the rule.' },
    { name: 'Zero need', text: 'When num2 has no set bits, the answer is zero.' },
  ],
  patterns: [
    { name: 'Keep high bits', text: 'Matching num1 at high bits keeps XOR small.' },
    { name: 'Spend the budget', text: 'Remaining set bits go to the lowest free positions.' },
    { name: 'Two passes', text: 'The first pass matches, the second fills.' },
  ],
};

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the bitwise adder: XOR gives the sum without carries, AND marks the carries,
// and a left shift moves them one column over. Repeat until no carry is left.

const SIMILAR = [
  { number: 67, title: 'Add Binary', relation: 'variation_of', pattern: 'add two numbers column by column while carrying, here written as digit strings' },
  { number: 136, title: 'Single Number', relation: 'similar_to', pattern: 'XOR combines values so that repeated bits cancel out' },
  { number: 191, title: 'Number of 1 Bits', relation: 'similar_to', pattern: 'inspect individual bit positions with masks and shifts' },
];

const CODE = `def get_sum(a, b):
    mask = 0xFFFFFFFF
    while b & mask:
        partial = (a ^ b) & mask
        carry = ((a & b) << 1) & mask
        a = partial
        b = carry
    return a if a <= 0x7FFFFFFF else ~(a ^ mask)
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Carry propagation with XOR and AND',
  templateName: 'xor-and-carry-loop',
  title: 'Sum of two integers',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Word width', text: 'Keep the mask at the width the problem allows; a wider or unbounded width needs the mask and sign step removed or adjusted.' },
    { name: 'Other operation', text: 'Subtraction becomes addition of the negated value, and the same loop still applies after the negation is written with bit operations.' },
    { name: 'Carry counting', text: 'When the question asks how many carries occur, count the rounds in which the carry value is non-zero instead of returning the sum.' },
  ],
  patterns: [
    { name: 'Split sum and carry', text: 'XOR keeps the column results and AND finds the columns that generate a carry, so the addition is separated into two simpler parts.' },
    { name: 'Repeat until settled', text: 'Each round moves carries one column left, so the carry eventually reaches zero within the word width and the loop ends.' },
    { name: 'Mask to the word width', text: 'Masking after each step keeps the values in a fixed width, and the final sign check maps the result back to a negative number.' },
  ],
};

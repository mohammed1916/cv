// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the bit-by-bit recovery: each bit is found by asking which answer shows it.

const SIMILAR = [
  { number: 136, title: 'Single Number', relation: 'similar_to', pattern: 'bitwise XOR and bit tests' },
];

const CODE = `def recover_number(ask, bits):
    # ask(mask) returns the bitwise OR of the hidden number with mask (interactive query)
    total = ask(0)
    result = 0
    for b in range(bits):
        bit = 1 << b
        if ask(bit) & bit:     # the bit is set in the hidden number
            result |= bit
    return result
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Recover bits with queries',
  templateName: 'bit-by-bit-query',
  title: 'Guess the number using bitwise questions',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Query type', text: 'Change the probe when the query returns AND or XOR instead of OR.' },
    { name: 'Width', text: 'Change the bit count to the maximum value in the statement.' },
  ],
  patterns: [
    { name: 'One bit at a time', text: 'Each query isolates one bit position.' },
    { name: 'Bit test', text: 'Use an AND with a single-bit mask to read one bit.' },
  ],
};

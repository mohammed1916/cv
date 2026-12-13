// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is binary exponentiation: read the exponent bit by bit, squaring the base at each step
// and multiplying it into the answer whenever the current bit is set.

const SIMILAR = [
  { number: 372, title: 'Super Pow', relation: 'variation_of', pattern: 'the exponent is given as a large array of digits, so the same halving idea is applied digit by digit' },
  { number: 29, title: 'Divide Two Integers', relation: 'similar_to', pattern: 'build up a quotient from doubled multiples, which mirrors squaring the power' },
  { number: 69, title: 'Sqrt(x)', relation: 'similar_to', pattern: 'a logarithmic search over a numeric range that narrows by half each step' },
];

const CODE = `def my_pow(x, n):
    if n < 0:
        x, n = 1 / x, -n
    result = 1.0
    power = x
    while n > 0:
        if n & 1:
            result *= power
        power *= power
        n >>= 1
    return result
`;

export const template = {
  category: 'Math',
  pattern: 'Binary exponentiation by halving the exponent',
  templateName: 'binary-exponentiation',
  title: 'Pow(x, n)',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Modular result', text: 'Reduce result and power modulo a fixed value after each multiply; the bit loop and the number of steps stay the same.' },
    { name: 'Matrix base', text: 'Replace the scalar multiply with a matrix product and the identity with the identity matrix; the same loop computes matrix powers, as in Fibonacci-style recurrences.' },
    { name: 'Negative exponent', text: 'Invert the base once at the start, then treat the exponent as a positive number; a zero base with a negative exponent must be rejected before the loop.' },
  ],
  patterns: [
    { name: 'Halve the exponent', text: 'Each step removes the lowest bit of n, so the loop runs about log2(n) times instead of n times.' },
    { name: 'Square the base', text: 'After each bit, the power holds base raised to the next power of two, so no repeated multiplication is needed.' },
    { name: 'Accumulate only set bits', text: 'The answer is the product of the powers that correspond to the set bits of the exponent, so unset bits are skipped.' },
  ],
};

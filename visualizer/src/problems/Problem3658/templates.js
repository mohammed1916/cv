// Template data for the 3658 "Template" stage: reduce a pair of formulas with a shared factor,
// then use the fact that consecutive integers are coprime.

const SIMILAR = [
  { number: 1979, title: 'Find Greatest Common Divisor of Array', relation: 'variation_of', pattern: 'take the gcd of two derived values with Euclid' },
  { number: 2413, title: 'Smallest Even Multiple', relation: 'similar_to', pattern: 'use gcd/lcm identities instead of searching' },
  { number: 1071, title: 'Greatest Common Divisor of Strings', relation: 'similar_to', pattern: 'Euclid on lengths, then check the shared block' },
];

export const template = {
  category: 'Math',
  pattern: 'Closed form, then gcd identity',
  templateName: 'closed-form-gcd',
  title: 'Replace sums by formulas, then factor out the gcd',
  similarProblems: SIMILAR,
  code: `def gcd(first, second):
    while second != 0:
        first, second = second, first % second
    return first

def solve(n):
    a = formula_a(n)          # e.g. n * n
    b = formula_b(n)          # e.g. n * (n + 1)
    return gcd(a, b)          # or the identity you proved, e.g. n
`,
  commonChanges: [
    { name: 'The formulas', text: 'Swap in the closed forms for the quantities: the first n odd numbers sum to n^2, the first n even numbers to n(n + 1), 1 + ... + n to n(n + 1) / 2.' },
    { name: 'Factor the shared part', text: 'Write both values as k * x and k * y. Then gcd = k * gcd(x, y), and if x and y differ by 1 the answer is k.' },
    { name: 'gcd vs lcm', text: 'For an lcm question use a / gcd(a, b) * b, dividing first so the product stays small.' },
  ],
  patterns: [
    { name: 'Common for loop', text: 'The iterative Euclid loop replaces (a, b) with (b, a mod b) until b is 0. It needs no stack and is the safest form for large inputs.' },
    { name: 'Recursive call', text: 'Recursive Euclid: gcd(a, b) = a when b is 0, else gcd(b, a mod b). The depth is logarithmic; here it is always 4 calls.' },
    { name: 'Index checks (i + 1, i - 1)', text: 'No indexing is needed; the loop over i from 1 to n is only there to build the sums and disappears with the closed form.' },
    { name: 'Null checks', text: 'gcd(a, 0) = a is the base case; make sure the inputs are positive (n >= 1), otherwise gcd(0, 0) is undefined.' },
    { name: 'Fallback', text: 'If you cannot prove the identity, keep the closed forms and call gcd: it is still O(log n) and always correct.' },
  ],
}

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template builds an XOR basis, the linear span of the values over GF(2), and reads its largest element.

const SIMILAR = [
  { number: 421, title: 'Maximum XOR of Two Numbers in an Array', relation: 'similar_to', pattern: 'a bit-by-bit XOR basis built over values' },
  { number: 1310, title: 'XOR Queries of a Subarray', relation: 'similar_to', pattern: 'XOR combinations of values' },
];

const CODE = `def max_xor_of_subsequences(nums):
    basis = []                           # reduced XOR basis, highest bit first
    for x in nums:
        for b in basis:
            x = min(x, x ^ b)            # remove a bit already covered
        if x:
            basis.append(x)
            basis.sort(reverse=True)
    best = 0
    for b in basis:
        best = max(best, best ^ b)       # greedy: keep each basis vector that raises the XOR
    return best
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'XOR basis and span',
  templateName: 'xor-basis-span',
  title: 'Maximum XOR of subsequences',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Bit width', text: 'The basis size follows the bit width of the values; nothing else changes.' },
    { name: 'Count', text: 'Add a count of how many subsequences give the maximum when that is asked.' },
  ],
  patterns: [
    { name: 'Span of the values', text: 'Every subsequence XOR is in the span of the values, which the basis describes.' },
    { name: 'Greedy on the basis', text: 'Taking each basis vector when it raises the total reaches the largest span element.' },
  ],
};

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = `def max_sum_after_flips(values, k):
    even = 0                          # best sum with an even number of flipped items
    odd = float("-inf")               # best sum with an odd number of flipped items
    for v in values:
        flip = v ^ k                  # value after one operation on this item
        even, odd = (
            max(even + v, odd + flip),   # keep, or flip: parity of flips stays even
            max(odd + v, even + flip),   # keep, or flip: parity of flips becomes odd
        )
    return even
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Take every gain, fix parity at the end',
  templateName: 'parity-state-choice',
  title: 'Find the maximum sum of node values',
  similarProblems: [
    { number: 1005, title: 'Maximize Sum Of Array After K Negations', relation: 'similar_to', pattern: 'flip values and give up the smallest loss when parity forces it' },
    { number: 1262, title: 'Greatest Sum Divisible by Three', relation: 'similar_to', pattern: 'best sum with a small parity-like state' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Different flip', text: 'Replacing the xor with another operation changes the gain per value.' },
    { name: 'Edge pairs only', text: 'If only tree edges may be flipped, parity of the count is still the key.' },
  ],
  patterns: [
    { name: 'Gain per value', text: 'Flip every value whose xor with k raises it.' },
    { name: 'Odd count', text: 'If an odd number of flips is chosen, give up the smallest change in magnitude.' },
  ],
};

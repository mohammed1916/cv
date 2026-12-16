// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy bit build: place the ones of the largest number at the highest positions of the binary string.

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Sort by bit length then concatenate',
  templateName: 'binary-concat-order',
  title: 'Maximum possible number by binary concatenation',
  similarProblems: [
    { number: 179, title: 'Largest Number', relation: 'similar_to', pattern: 'order pieces by a comparison key then join' },
    { number: 1318, title: 'Minimum Flips to Make a OR b Equal to c', relation: 'similar_to', pattern: 'bit-level decisions' },
  ],
  code: `from functools import cmp_to_key

def max_binary_concat(nums):
    def cmp(a, b):
        ab = bin(a)[2:] + bin(b)[2:]
        ba = bin(b)[2:] + bin(a)[2:]
        return (ba > ab) - (ba < ab)
    parts = sorted(nums, key=cmp_to_key(cmp))
    return int("".join(bin(x)[2:] for x in parts), 2)
`,
  commonChanges: [
    { name: 'Order key', text: 'Change the comparison when the join order rule changes.' },
  ],
  patterns: [
    { name: 'Pairwise order', text: 'Choose the order of two pieces by which join is larger, then sort.' },
  ],
};

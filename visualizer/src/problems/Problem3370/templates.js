// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a bit-fill search: start from one and fill the low zero bits until the value reaches the bound.

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Smallest value with all bits set',
  templateName: 'fill-low-bits',
  title: 'Smallest number with all set bits',
  similarProblems: [
    { number: 191, title: 'Number of 1 Bits', relation: 'similar_to', pattern: 'count set bits of a number' },
    { number: 1009, title: 'Complement of Base 10 Integer', relation: 'similar_to', pattern: 'flip the bits of a number' },
  ],
  code: `def smallest_all_ones(n):
    # the smallest number at least n whose binary form is all ones
    x = 1
    while x < n:
        x = x * 2 + 1
    return x
`,
  commonChanges: [
    { name: 'Target', text: 'Change the bound check; the doubling-and-add step stays the same.' },
  ],
  patterns: [
    { name: 'All ones', text: 'Numbers of the form 2^k - 1 are the all-ones values.' },
  ],
};

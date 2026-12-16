// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template builds the largest number by placing the digits in descending order and checking the parity rule.

const SIMILAR = [
  { number: 179, title: 'Largest Number', relation: 'similar_to', pattern: 'sort values with a custom order so the concatenation is largest' },
  { number: 2864, title: 'Maximum Odd Binary Number', relation: 'similar_to', pattern: 'arrange digits greedily with a parity constraint on the last one' },
];

const CODE = `def largest_even_number(digits):
    evens = sorted((d for d in digits if d % 2 == 0), reverse=True)
    if not evens:
        return ""
    return "".join(str(d) for d in evens)
`;

export const template = {
  category: 'Greedy',
  pattern: 'Sort digits for the largest value',
  templateName: 'sorted-digit-build',
  title: 'Largest even number',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Parity rule', text: 'Change the kept digits if the number must end in a particular digit.' },
    { name: 'Empty result', text: 'Return the sentinel when no valid digit exists.' },
  ],
  patterns: [
    { name: 'Descending order', text: 'Placing larger digits first gives the largest number of that length.' },
    { name: 'Filter first', text: 'The parity filter runs before the ordering.' },
  ],
};

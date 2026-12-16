// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts by digit length in closed form, so large ranges need no loop over every value.

const SIMILAR = [
  { number: 233, title: 'Number of Digit One', relation: 'similar_to', pattern: 'count by digit position instead of scanning every value' },
];

const CODE = `def count_commas_fast(lo, hi):
    def upto(n):
        total = 0
        length = 1
        start = 1
        while start <= n:
            end = min(n, start * 10 - 1)
            if length >= 4:
                total += (end - start + 1) * ((length - 1) // 3)
            start *= 10
            length += 1
        return total
    return upto(hi) - upto(lo - 1)
`;

export const template = {
  category: 'Digit Processing',
  pattern: 'Closed-form digit lengths',
  templateName: 'digit-length-closed-form',
  title: 'Count commas in range II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Range size', text: 'Use the difference of two prefix counts, as in the code.' },
    { name: 'Separator', text: 'Change the group size and the per-length rule together.' },
  ],
  patterns: [
    { name: 'Blocks by length', text: 'All values with the same digit length share one comma count.' },
    { name: 'Prefix difference', text: 'The answer is the count up to the high end minus the count up to the low end minus one.' },
  ],
};

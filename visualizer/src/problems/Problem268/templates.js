// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the closed-form sum method: the full range has a known total, so the gap between that total and the sum of the values present is the answer.

const SIMILAR = [
  { number: 448, title: 'Find All Numbers Disappeared in an Array', relation: 'variation_of', pattern: 'values lie in a known range, so the absent ones are found by comparing against the full range' },
  { number: 645, title: 'Set Mismatch', relation: 'similar_to', pattern: 'a known full range and one defect; comparing sums or counts exposes both the repeated and the missing value' },
  { number: 136, title: 'Single Number', relation: 'similar_to', pattern: 'combine every value with XOR so paired values cancel and the odd one out remains' },
];

const CODE = `def missing_number(nums):
    n = len(nums)
    expected = n * (n + 1) // 2
    total = 0
    for value in nums:
        total += value
    return expected - total
`;

export const template = {
  category: 'Math',
  pattern: 'Known total minus actual total',
  templateName: 'range-sum-gap',
  title: 'Missing number',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Range start', text: 'If the range starts at a value other than zero, the expected total becomes the sum of that shifted range, computed from its first and last values.' },
    { name: 'Two missing values', text: 'With two gaps, one sum is not enough; pair the sum with a sum of squares to form two equations, then solve for both values.' },
    { name: 'Return form', text: 'Return the gap as a single value, or return every absent value by comparing each expected value against a seen set when more than one is missing.' },
  ],
  patterns: [
    { name: 'Compare with a known total', text: 'When the complete collection has a formula for its total, the difference from the observed total reveals what is absent without locating it directly.' },
    { name: 'Accumulate once', text: 'A single pass over the values builds the observed total, so the work is linear and needs only one running number.' },
    { name: 'Watch for overflow', text: 'The expected total grows quadratically; languages with fixed-width integers should check the bound, though Python integers do not overflow.' },
  ],
};

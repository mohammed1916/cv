// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a min and max pass: find both extremes, then return any value that is neither.

const SIMILAR = [
  { number: 414, title: 'Third Maximum Number', relation: 'similar_to', pattern: 'track the extremes of an array in one pass' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a single pass with a lookup' },
];

const CODE = `def findNeitherMinNorMax(nums):
    if len(nums) < 3:
        return -1
    lo, hi = min(nums), max(nums)
    for x in nums:
        if x != lo and x != hi:
            return x                 # any value between the extremes works
    return -1
`;

export const template = {
  category: 'Arrays',
  pattern: 'Extremes first',
  templateName: 'min-max-then-middle',
  title: 'Neither minimum nor maximum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Length check', text: 'Change the minimum length when the problem demands more elements.' },
    { name: 'Answer choice', text: 'Return the first match, or a specific one, depending on the rule.' },
  ],
  patterns: [
    { name: 'Find the extremes', text: 'Any value strictly between the minimum and maximum is valid.' },
    { name: 'Second pass', text: 'Check the array again against the two extremes.' },
  ],
};

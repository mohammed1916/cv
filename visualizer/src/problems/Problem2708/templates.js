// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Take every positive value and pair up the negatives from the largest magnitude, unless nothing positive can be formed.

const SIMILAR = [
  { number: 152, title: 'Maximum Product Subarray', relation: 'similar_to', pattern: 'sign flips matter in a product' },
  { number: 1464, title: 'Maximum Product of Two Elements in an Array', relation: 'similar_to', pattern: 'two extremes for a product' },
  { number: 628, title: 'Maximum Product of Three Numbers', relation: 'similar_to', pattern: 'sort then compare the ends' },
];

const CODE = `negs = sorted(x for x in nums if x < 0)
pos = [x for x in nums if x > 0]
product = 1
used = False
for i in range(0, len(negs) - 1, 2):
    product *= negs[i] * negs[i + 1]; used = True
for x in pos: product *= x; used = True
return product if used else max(nums)
`;

export const template = {
  category: 'Greedy',
  pattern: 'Pair negatives by magnitude',
  templateName: 'greedy-pair-negatives',
  title: 'Maximum Strength of a Group',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Single value', text: 'A lone value can be the best group.' },
    { name: 'Zero', text: 'Zero beats a negative group but loses to a positive one.' },
    { name: 'Odd negatives', text: 'The smallest-magnitude negative is left out.' },
  ],
  patterns: [
    { name: 'Pair negatives', text: 'Two negatives make a positive product.' },
    { name: 'Keep positives', text: 'Every positive helps the product.' },
    { name: 'Fallback', text: 'When no positive term exists, take the largest single value.' },
  ],
};

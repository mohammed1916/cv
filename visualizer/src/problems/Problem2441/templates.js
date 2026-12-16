// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Store every number in a set, then check each positive value for its negative partner.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'hash lookup for a partner value' },
  { number: 167, title: 'Two Sum II - Input Array Is Sorted', relation: 'similar_to', pattern: 'pair search with a set' },
  { number: 219, title: 'Contains Duplicate II', relation: 'similar_to', pattern: 'set membership in a window' },
];

const CODE = `seen = set(nums)
best = -1
for v in nums:
    if v > 0 and -v in seen:
        best = max(best, v)
return best
`;

export const template = {
  category: 'Math',
  pattern: 'Set lookup for a partner value',
  templateName: 'set-partner-lookup',
  title: 'Largest Positive Integer That Exists With Its Negative',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Range', text: 'Values run from -1000 to 1000 in the rule.' },
    { name: 'No pair', text: 'Return -1 when no positive has a negative partner.' },
    { name: 'Zero', text: 'Zero has no partner and is ignored.' },
  ],
  patterns: [
    { name: 'Set lookup', text: 'Membership checks run in constant time.' },
    { name: 'Positive only', text: 'Only positives can be the answer.' },
    { name: 'Maximum scan', text: 'One pass keeps the largest valid value.' },
  ],
};

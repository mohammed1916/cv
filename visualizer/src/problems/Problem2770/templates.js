// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Each index keeps the most jumps that reach it from any earlier reachable index within the allowed difference.

const SIMILAR = [
  { number: 55, title: 'Jump Game', relation: 'similar_to', pattern: 'reachability from earlier positions' },
  { number: 45, title: 'Jump Game II', relation: 'variation_of', pattern: 'minimum jumps over reachable positions' },
  { number: 1871, title: 'Jump Game VII', relation: 'similar_to', pattern: 'window of reachable earlier positions' },
];

const CODE = `jumps = [-1] * n
jumps[0] = 0
for j in range(1, n):
    for i in range(j):
        if jumps[i] >= 0 and abs(nums[j] - nums[i]) <= target:
            jumps[j] = max(jumps[j], jumps[i] + 1)
return jumps[-1]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Best jump count per index',
  templateName: 'best-jump-dp',
  title: 'Maximum Number of Jumps to Reach the Last Index',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target', text: 'Change the allowed difference to change which jumps work.' },
    { name: 'Unreachable', text: 'A negative value marks an index that cannot be reached.' },
    { name: 'Single index', text: 'Zero jumps when the start is the last index.' },
  ],
  patterns: [
    { name: 'Best prefix', text: 'Each index keeps the most jumps that reach it.' },
    { name: 'Allowed difference', text: 'Only close values can be jumped between.' },
    { name: 'Final answer', text: 'The last index reports its best value.' },
  ],
};

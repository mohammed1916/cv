// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Each earlier index is a line in x = nums[j]; keep the upper hull of those lines and binary search it for each landing value.

const SIMILAR = [
  { number: 1871, title: 'Jump Game VII', relation: 'similar_to', pattern: 'reachable window in a DP over positions' },
  { number: 1696, title: 'Jump Game VI', relation: 'similar_to', pattern: 'DP with a best earlier value' },
  { number: 1388, title: 'Pizza With 3n Slices', relation: 'similar_to', pattern: 'DP with a best sum rule' },
];

const CODE = `lines = []                              # each earlier index j is the line y = nums[j] * x + dp[j]
dp = [0] * n
for i in range(1, n):
    add_line(lines, nums[i - 1], dp[i - 1])        # convex hull keeps only useful lines
    dp[i] = query_hull(lines, i + 1)               # best line at x = i + 1
return dp[-1]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Convex hull trick over lines',
  templateName: 'hull-trick-dp',
  title: 'Maximum Array Hopping Score II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Input size', text: 'Large arrays need the hull to stay efficient.' },
    { name: 'Line order', text: 'Lines are added with increasing slope.' },
    { name: 'Query value', text: 'Each query uses the current landing value.' },
  ],
  patterns: [
    { name: 'Lines from indices', text: 'Each earlier index becomes a line.' },
    { name: 'Upper hull', text: 'Dominated lines are removed.' },
    { name: 'Binary search query', text: 'Each landing value finds its best line by search.' },
  ],
};

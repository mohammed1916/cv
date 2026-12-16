// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template scans from the right to find the longest strictly increasing suffix, and removes the prefix before it.

const SIMILAR = [
  { number: 300, title: 'Longest Increasing Subsequence', relation: 'similar_to', pattern: 'compare each value with its neighbour to find increasing runs' },
];

const CODE = `def min_prefix_removal(nums):
    i = len(nums) - 1
    while i > 0 and nums[i - 1] < nums[i]:
        i -= 1                        # walk left while the suffix stays strictly increasing
    return i                          # remove nums[0:i]
`;

export const template = {
  category: 'Scanning',
  pattern: 'Longest valid suffix',
  templateName: 'suffix-scan',
  title: 'Minimum prefix removal to make array strictly increasing',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Direction', text: 'Change the comparison to decreasing if the statement needs that order.' },
    { name: 'Removal cost', text: 'If removals have a cost, compare the cut points by their total.' },
  ],
  patterns: [
    { name: 'Scan from the end', text: 'The longest valid suffix is found from the right in one pass.' },
    { name: 'Cut point', text: 'The answer is the index where the kept suffix starts.' },
  ],
};

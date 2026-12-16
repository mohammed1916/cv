// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a house-robber style DP that keeps the best total with and without the last item.

const SIMILAR = [
  { number: 198, title: 'House Robber', relation: 'variation_of', pattern: 'keep the best total that takes or skips the current item' },
  { number: 213, title: 'House Robber II', relation: 'similar_to', pattern: 'run the same DP on two cut versions of a circle' },
];

const CODE = `def house_robber_v(nums):
    take, skip = 0, 0                 # best total ending with or without the last house
    for x in nums:
        take, skip = skip + x, max(take, skip)
    return max(take, skip)
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Take or skip the current item',
  templateName: 'take-skip-dp',
  title: 'House robber V',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Adjacency rule', text: 'Change the skip rule when the statement forbids a different gap.' },
    { name: 'Value', text: 'Replace the house value with the value the statement defines.' },
  ],
  patterns: [
    { name: 'Two states', text: 'Each item needs the best total with and without it.' },
    { name: 'Rolling values', text: 'Only the previous two states are kept.' },
  ],
};

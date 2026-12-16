// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template checks the parity pattern of the array and counts the moves needed to make all values share one parity.

const SIMILAR = [
  { number: 2011, title: 'Final Value of Variable After Performing Operations', relation: 'similar_to', pattern: 'a simple state update over a sequence' },
];

const CODE = `def construct_uniform_parity(nums):
    even = sum(1 for x in nums if x % 2 == 0)
    odd = len(nums) - even
    return min(even, odd)            # convert the smaller parity group
`;

export const template = {
  category: 'Parity',
  pattern: 'Smaller parity group',
  templateName: 'parity-smaller-group',
  title: 'Construct uniform parity array I',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target parity', text: 'Change the target to the parity the statement requires.' },
    { name: 'Conversion', text: 'Count the cost of each conversion the statement allows.' },
  ],
  patterns: [
    { name: 'Two groups', text: 'Values split into even and odd groups.' },
    { name: 'Cheaper side', text: 'Converting the smaller group is the cheapest way to unify parity.' },
  ],
};

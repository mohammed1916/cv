// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a subset search by bitmask: find a subset whose product equals the target.

const SIMILAR = [
  { number: 416, title: 'Partition Equal Subset Sum', relation: 'similar_to', pattern: 'a subset search for a target value' },
  { number: 698, title: 'Partition to K Equal Sum Subsets', relation: 'similar_to', pattern: 'a bitmask over which items are used' },
];

const CODE = `def can_partition_products(nums, target):
    # find a subset whose product is target, then the rest has product target squared over that
    reachable = {1}
    for x in nums:
        reachable |= {p * x for p in reachable if p * x <= target * target}
    return target * target in reachable
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Reachable products',
  templateName: 'reachable-products',
  title: 'Split numbers into two equal-product halves',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target', text: 'Change the target when the products must equal a different value.' },
    { name: 'Groups', text: 'Track more groups when the split is into more than two parts.' },
    { name: 'Limit', text: 'Cap products above the limit to keep the set small.' },
  ],
  patterns: [
    { name: 'Reachable set', text: 'The set holds every product that can be formed so far.' },
    { name: 'Cap the set', text: 'Products above the limit can be dropped from the set.' },
  ],
};

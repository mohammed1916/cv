// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the 0/1 subset-sum table: a boolean per reachable sum, swept downward so each number is used at most once.

const SIMILAR = [
  { number: 494, title: 'Target Sum', relation: 'variation_of', pattern: 'signs turn the numbers into a subset sum with a computed target, counted by the same table' },
  { number: 698, title: 'Partition to K Equal Sum Subsets', relation: 'variation_of', pattern: 'the same equal-share target, but the numbers are split into k groups instead of two' },
  { number: 474, title: 'Ones and Zeroes', relation: 'similar_to', pattern: 'a 0/1 choice per item over a capacity table, swept so each item is taken at most once' },
];

const CODE = `def can_partition(nums):
    total = sum(nums)
    if total % 2:
        return False
    target = total // 2
    reachable = [False] * (target + 1)
    reachable[0] = True
    for num in nums:
        for s in range(target, num - 1, -1):
            if reachable[s - num]:
                reachable[s] = True
        if reachable[target]:
            return True
    return reachable[target]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Subset sum table swept downward',
  templateName: 'subset-sum-table',
  title: 'Partition equal subset sum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target rule', text: 'Change how the target is derived (half the total, a signed sum, a fixed value) and the same table answers the new question.' },
    { name: 'Table value', text: 'Store counts instead of booleans to count subsets, or store the best value to optimise, while the downward sweep stays the same.' },
    { name: 'Extra dimension', text: 'Add a second capacity, such as a count limit, as another table axis when the problem limits two resources at once.' },
  ],
  patterns: [
    { name: 'Sweep downward', text: 'Scanning sums from the target down to the current number means each value is read before it is updated in this pass, so no number is used twice.' },
    { name: 'Parity shortcut', text: 'An odd total can never split into two equal halves, so the table is skipped entirely when the total is odd.' },
    { name: 'Early exit', text: 'Once the target sum becomes reachable the answer is known, so the outer loop can stop before the remaining numbers are processed.' },
  ],
};

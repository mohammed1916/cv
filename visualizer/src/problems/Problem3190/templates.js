// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the count of moves to fix the remainders: each element needs the least steps to reach a multiple of three.

const SIMILAR = [
  { number: 2862, title: 'Maximum Element-Sum of a Complete Subset', relation: 'similar_to', pattern: 'cost per element from its remainder' },
];

const CODE = `def min_operations(nums):
    total = 0
    for v in nums:
        r = v % 3
        total += min(r, 3 - r)          # one step up or down reaches a multiple of three
    return total
`;

export const template = {
  category: 'Modular Arithmetic',
  pattern: 'Cost from remainder',
  templateName: 'remainder-cost-sum',
  title: 'Find minimum operations to make all elements divisible by three',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Divisor', text: 'Change the divisor and the cost table when the target is another value.' },
    { name: 'Step size', text: 'Change the step cost when the operation adds or removes more than one.' },
  ],
  patterns: [
    { name: 'Remainder class', text: 'Every element falls in one remainder class with a fixed cost.' },
    { name: 'Sum of local costs', text: 'The total is a sum of independent costs.' },
  ],
};

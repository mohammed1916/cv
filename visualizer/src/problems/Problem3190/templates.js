// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 462, title: "Minimum Moves to Equal Array Elements II", relation: "similar_to", pattern: "sum of independent per-element costs" },
  { number: 1827, title: "Minimum Operations to Make the Array Increasing", relation: "similar_to", pattern: "each element pays its own fixed cost" },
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
    { name: "Divisor", text: "Change the divisor and the cost table when the target is another number." },
    { name: "Step size", text: "Change the cost when an operation moves by more than one." },
    { name: "One direction", text: "Allow only increments, so the cost becomes divisor minus remainder." },
  ],
  patterns: [
    { name: "Remainder class", text: "Every element falls in one remainder class with a fixed cost." },
    { name: "Sum of local costs", text: "The total is a sum of independent costs." },
  ],
};

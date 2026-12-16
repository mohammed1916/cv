// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the running rank count: each insert pays the smaller of the counts on its two sides.

const SIMILAR = [
  { number: 315, title: 'Count of Smaller Numbers After Self', relation: 'similar_to', pattern: 'count earlier or later values that are smaller, with a Fenwick or merge pass' },
  { number: 307, title: 'Range Sum Query - Mutable', relation: 'similar_to', pattern: 'Fenwick tree over small integer values for prefix counts' },
];

const CODE = `def insertion_cost(instructions):
    MOD = 1000000007
    cost = 0
    inserted = []
    for v in instructions:
        less = sum(1 for x in inserted if x < v)
        greater = sum(1 for x in inserted if x > v)
        cost += min(less, greater)     # pay the cheaper side of the insert
        inserted.append(v)
    return cost % MOD
`;

export const template = {
  category: 'Fenwick Tree',
  pattern: 'Prefix counts over small values',
  templateName: 'running-rank-cost',
  title: 'Cost of building a sorted array by inserting values',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Value range', text: 'With a small value range, a count array with prefix sums replaces the scan.' },
    { name: 'Cost rule', text: 'Change the min to a sum or a max if the cost of each insert follows a different rule.' },
    { name: 'Modulus', text: 'Apply the modulus only to the running total when the counts are large.' },
  ],
  patterns: [
    { name: 'Count with a tree', text: 'A Fenwick tree answers how many smaller values are present in logarithmic time.' },
    { name: 'Two sides of a value', text: 'Smaller and larger counts together give the left and right options for each insert.' },
    { name: 'Add after counting', text: 'The new value is added only after its cost is charged, so it never counts against itself.' },
  ],
};

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts the values and checks the sorted order against the original positions.

const SIMILAR = [
  { number: 912, title: 'Sort an Array', relation: 'similar_to', pattern: 'sort, then compare the result with the original order' },
];

const CODE = `def sum_of_sortable(nums):
    order = sorted(range(len(nums)), key=lambda i: nums[i])
    total = 0
    for pos, idx in enumerate(order):
        if pos != idx:
            total += nums[idx]
    return total
`;

export const template = {
  category: 'Sorting',
  pattern: 'Sorted positions',
  templateName: 'sorted-position-compare',
  title: 'Sum of sortable integers',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Sort key', text: 'Change the sort key to the statement rule.' },
    { name: 'Sum rule', text: 'Change which values are summed to match the statement.' },
  ],
  patterns: [
    { name: 'Order check', text: 'Comparing the sorted order with the original shows which positions move.' },
    { name: 'Single sort', text: 'One sort gives the needed order.' },
  ],
};

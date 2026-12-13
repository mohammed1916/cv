// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the two-pointer sweep on a sorted array: start at both ends and move the pointer whose value is responsible for the gap.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'variation_of', pattern: 'the same pair target without the sorted order, so a hash map replaces the pointers' },
  { number: 15, title: '3Sum', relation: 'similar_to', pattern: 'fix one value, then run the two-pointer sweep over the rest of the sorted array' },
  { number: 11, title: 'Container With Most Water', relation: 'similar_to', pattern: 'two ends move inward, and each move discards the side that cannot improve the answer' },
];

const CODE = `def two_sum(numbers, target):
    left, right = 0, len(numbers) - 1
    while left < right:
        total = numbers[left] + numbers[right]
        if total == target:
            return [left + 1, right + 1]
        if total < target:
            left += 1
        else:
            right -= 1
    return []
`;

export const template = {
  category: 'Two Pointers',
  pattern: 'Inward sweep on a sorted array',
  templateName: 'sorted-two-pointers',
  title: 'Two sum on a sorted array',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target rule', text: 'Change the test (difference, product, or a range) while keeping the same rule: a result that is too small moves the left pointer, and one that is too large moves the right pointer.' },
    { name: 'Return form', text: 'Return the positions, a boolean, or every matching pair; collecting every pair means advancing both pointers after a match and skipping repeated values.' },
    { name: 'Index base', text: 'Keep the index base in one place: the sweep works on zero-based positions, and only the returned answer is shifted to one-based positions when the statement asks for it.' },
  ],
  patterns: [
    { name: 'Order gives direction', text: 'Because the array is sorted, a sum that is too small can only be fixed by a larger left value, so the left pointer is the one to move.' },
    { name: 'Discard, do not revisit', text: 'Each move rules out one value for every remaining partner, so the pointers meet after at most one pass over the array.' },
    { name: 'Constant extra space', text: 'The sweep stores only two indices, which is why it is preferred to a hash map when the input is already sorted.' },
  ],
};

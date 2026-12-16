// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the middle-element count: find the middle value and check that it appears exactly once.

const SIMILAR = [
  { number: 1748, title: 'Sum of Unique Elements', relation: 'similar_to', pattern: 'count how often each value appears' },
  { number: 2404, title: 'Most Frequent Even Element', relation: 'similar_to', pattern: 'frequency checks on values' },
];

const CODE = `def unique_middle_element(nums):
    n = len(nums)
    if n % 2 == 0:
        return False
    mid = n // 2
    target = nums[mid]
    return sum(1 for x in nums if x == target) == 1
`;

export const template = {
  category: 'Arrays',
  pattern: 'Middle value frequency',
  templateName: 'middle-frequency-check',
  title: 'Unique middle element',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Position', text: 'Change the index when the task uses a different element.' },
    { name: 'Uniqueness', text: 'Count with a map when the check is repeated for many positions.' },
    { name: 'Length', text: 'Handle even-length arrays by the rule the task gives.' },
  ],
  patterns: [
    { name: 'Middle index', text: 'The middle index is length divided by two, rounded down.' },
    { name: 'Count once', text: 'A linear count tests whether the value appears exactly once.' },
    { name: 'Single pass', text: 'One scan is enough.' },
  ],
};

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts by a derived key: the absolute value decides the order, and the sign breaks no ties.

const SIMILAR = [
  { number: 912, title: 'Sort an Array', relation: 'similar_to', pattern: 'sort with a derived key' },
  { number: 905, title: 'Sort Array By Parity', relation: 'similar_to', pattern: 'reorder by a property of each value' },
];

const CODE = `def sort_by_absolute_value(nums):
    return sorted(nums, key=abs)         # order by distance from zero
`;

export const template = {
  category: 'Sorting',
  pattern: 'Sort by a derived key',
  templateName: 'derived-key-sort',
  title: 'Sort array by absolute value',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Key', text: 'Change the key function to another derived value, such as square or digit sum.' },
    { name: 'Tie order', text: 'Add a second key component when equal absolute values need a fixed order.' },
  ],
  patterns: [
    { name: 'Key function', text: 'One function gives each value the number that decides its position.' },
    { name: 'Stable ties', text: 'Python sort is stable, so equal keys keep their input order.' },
  ],
};

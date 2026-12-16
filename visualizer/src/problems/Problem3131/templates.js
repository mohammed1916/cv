// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = `return min(nums2) - min(nums1)
`;

export const template = {
  category: 'Array',
  pattern: 'Smallest values fix the shift',
  templateName: 'min-shift-difference',
  title: 'Find the Integer Added to Array I',
  similarProblems: [
    { number: 3132, title: 'Find the Integer Added to Array II', relation: 'variation_of', pattern: 'same idea with two values removed' },
    { number: 453, title: 'Minimum Moves to Equal Array Elements', relation: 'similar_to', pattern: 'shift every value by the same step' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Two removals', text: 'Version II removes two elements, so test a few candidate shifts.' },
    { name: 'Per element', text: 'If each element may shift differently, the sorted-min trick no longer applies.' },
  ],
  patterns: [
    { name: 'Same shift', text: 'The difference between the two minimums is the shift.' },
    { name: 'Check', text: 'The shift must apply to every value; compare sorted lists to confirm.' },
  ],
};

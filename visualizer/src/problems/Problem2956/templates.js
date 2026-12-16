// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the set intersection: count how many positions of each array appear in the other.

const SIMILAR = [
  { number: 349, title: 'Intersection of Two Arrays', relation: 'similar_to', pattern: 'hash set membership' },
  { number: 350, title: 'Intersection of Two Arrays II', relation: 'similar_to', pattern: 'hash counts for matched values' },
];

const CODE = `def find_common_counts(nums1, nums2):
    set1, set2 = set(nums1), set(nums2)
    a = sum(1 for v in nums1 if v in set2)   # positions in nums1 found in nums2
    b = sum(1 for v in nums2 if v in set1)   # positions in nums2 found in nums1
    return [a, b]
`;

export const template = {
  category: 'Hashing',
  pattern: 'Membership counts with sets',
  templateName: 'set-membership-count',
  title: 'Find common elements between two arrays',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Count style', text: 'Count distinct values instead of positions by taking the size of the matched set.' },
    { name: 'Three arrays', text: 'Intersect the sets in turn when a third array is involved.' },
  ],
  patterns: [
    { name: 'Set lookup', text: 'A set answers each membership test in constant time.' },
    { name: 'Two counts', text: 'Each side is counted against the other, so the result is a pair.' },
  ],
};

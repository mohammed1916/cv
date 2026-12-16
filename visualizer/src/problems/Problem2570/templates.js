// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a two-pointer merge over id-sorted lists, summing values for matching ids.

const SIMILAR = [
  { number: 88, title: 'Merge Sorted Array', relation: 'similar_to', pattern: 'two pointers walk sorted lists in order' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'lookup or walk to combine matching keys' },
];

const CODE = `def merge_arrays(nums1, nums2):
    i = j = 0
    result = []
    while i < len(nums1) or j < len(nums2):
        if j == len(nums2) or (i < len(nums1) and nums1[i][0] < nums2[j][0]):
            result.append(nums1[i]); i += 1
        elif i == len(nums1) or nums2[j][0] < nums1[i][0]:
            result.append(nums2[j]); j += 1
        else:
            result.append([nums1[i][0], nums1[i][1] + nums2[j][1]])
            i += 1; j += 1
    return result
`;

export const template = {
  category: 'Two Pointers',
  pattern: 'Merge sorted pairs',
  templateName: 'two-pointer-merge-sum',
  title: 'Merge two 2D arrays by summing values',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Combine rule', text: 'Change how matching ids combine, such as taking the maximum instead of the sum.' },
    { name: 'Key order', text: 'Keep both lists sorted by id so the single pass stays correct.' },
  ],
  patterns: [
    { name: 'Merge with two pointers', text: 'Advance the pointer with the smaller key, and combine when keys are equal.' },
    { name: 'Single pass', text: 'Both inputs are read once, so the cost is linear in their total length.' },
  ],
};

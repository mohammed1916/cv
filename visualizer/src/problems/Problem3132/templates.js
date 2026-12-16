// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sorted candidate check: sort both arrays and test each candidate shift against the target array.

const SIMILAR = [
  { number: 1346, title: 'Check If N and Its Double Exist', relation: 'similar_to', pattern: 'check a candidate value against the other array with a set' },
];

const CODE = `def minimum_added_integer(nums1, nums2):
    nums1 = sorted(nums1)
    nums2 = sorted(nums2)
    candidates = {nums2[0] - nums1[i] for i in range(min(3, len(nums1)))}
    best = None
    for x in candidates:
        if all(v + x in set(nums2) for v in nums1) and len(nums1) == len(nums2):
            best = x if best is None else min(best, x)
    return best
`;

export const template = {
  category: 'Sorting',
  pattern: 'Candidate shift from sorted ends',
  templateName: 'candidate-shift-check',
  title: 'Find the integer added to array II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Removal', text: 'Change how many elements may be removed before matching.' },
    { name: 'Candidates', text: 'Add more candidate shifts from the sorted ends when removals are allowed.' },
  ],
  patterns: [
    { name: 'Few candidates', text: 'Sorted ends give only a handful of possible shifts.' },
    { name: 'Test each shift', text: 'Each candidate is checked against the whole array.' },
  ],
};

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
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
  similarProblems: [
    { number: 3131, title: 'Find the Integer Added to Array I', relation: 'variation_of', pattern: 'same shift without removals' },
    { number: 1346, title: 'Check If N and Its Double Exist', relation: 'similar_to', pattern: 'check whether a partner value exists' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Number removed', text: 'Removing more elements raises the number of candidate shifts.' },
    { name: 'Smallest shift', text: 'Return the largest shift instead by reversing the comparison.' },
  ],
  patterns: [
    { name: 'Candidate shifts', text: 'The smallest values of nums2 pair with one of the first three values of nums1.' },
    { name: 'Verify each', text: 'Remove two values, then check the rest match after sorting.' },
  ],
};

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sorted two-pointer scan: sort once, fix one value, then move two pointers toward each other while tracking the best candidate.

const SIMILAR = [
  { number: 15, title: '3Sum', relation: 'variation_of', pattern: 'same sort and two-pointer scan, but keep only triples whose sum is exactly zero' },
  { number: 18, title: '4Sum', relation: 'similar_to', pattern: 'fix two values in nested loops, then apply the same two-pointer scan to the rest' },
  { number: 259, title: '3Sum Smaller', relation: 'similar_to', pattern: 'sorted pointers count every pair whose triple sum falls below the bound' },
];

const CODE = `def three_sum_closest(nums, target):
    nums = sorted(nums)
    closest = nums[0] + nums[1] + nums[2]
    for i in range(len(nums) - 2):
        l, r = i + 1, len(nums) - 1
        while l < r:
            s = nums[i] + nums[l] + nums[r]
            if abs(s - target) < abs(closest - target):
                closest = s
            if s < target:
                l += 1
            else:
                r -= 1
    return closest
`;

export const template = {
  category: 'Two Pointers',
  pattern: 'Sorted scan toward a target',
  templateName: 'sorted-two-pointer-closest',
  title: '3Sum Closest',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Exact target', text: 'If only an exact match counts, stop at the first zero distance instead of tracking the closest sum.' },
    { name: 'Number of picks', text: 'Adding a fourth value adds one more fixed loop around the same two-pointer scan.' },
    { name: 'Ties in distance', text: 'The update uses a strict comparison, so the first sum found at a given distance is kept.' },
  ],
  patterns: [
    { name: 'Sort first', text: 'Sorting makes the sum move predictably: a larger left index raises it, a smaller right index lowers it.' },
    { name: 'Fix one, scan two', text: 'Each fixed first value leaves a sorted pair search, so the whole scan is quadratic.' },
    { name: 'Track distance, not sum', text: 'Compare candidates by their distance to the target, and keep the sum that is closest.' },
  ],
};

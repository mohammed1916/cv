// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sorted-fixed-pairs method: sort, fix two values with nested loops, then close the rest with two pointers.

const SIMILAR = [
  { number: 15, title: '3Sum', relation: 'variation_of', pattern: 'sort, fix one value, then close the remaining pair with two pointers' },
  { number: 167, title: 'Two Sum II - Input Array Is Sorted', relation: 'similar_to', pattern: 'two pointers on a sorted array, moving the ends toward the target' },
  { number: 454, title: '4Sum II', relation: 'similar_to', pattern: 'four values summing to a target, split into two pairs with a hash count' },
];

const CODE = `def four_sum(nums, target):
    nums = sorted(nums)
    result = []
    for i in range(len(nums) - 3):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        for j in range(i + 1, len(nums) - 2):
            if j > i + 1 and nums[j] == nums[j - 1]:
                continue
            l, r = j + 1, len(nums) - 1
            while l < r:
                s = nums[i] + nums[j] + nums[l] + nums[r]
                if s == target:
                    result.append([nums[i], nums[j], nums[l], nums[r]])
                    l += 1
                    while l < r and nums[l] == nums[l - 1]:
                        l += 1
                elif s < target:
                    l += 1
                else:
                    r -= 1
    return result
`;

export const template = {
  category: 'Two pointers',
  pattern: 'Sorted fixed pairs with two pointers',
  templateName: 'sorted-fixed-pairs-two-pointers',
  title: 'Four sum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Number of fixed values', text: 'Each extra fixed value adds one more outer loop; the last two values are always closed with two pointers.' },
    { name: 'Target', text: 'Only the comparison with the target changes; the sum is compared against it at every pointer position.' },
    { name: 'Repeated values', text: 'Skip equal neighbours at each fixed position and after each match so every distinct tuple is reported once.' },
  ],
  patterns: [
    { name: 'Sort first', text: 'Sorting makes equal values adjacent and lets the pointers move in one direction.' },
    { name: 'Skip repeats at each level', text: 'Repeated values at the fixed positions and at the left pointer would only repeat earlier results.' },
    { name: 'Bounded loops', text: 'The outer loops stop early enough that four distinct positions always remain.' },
  ],
};

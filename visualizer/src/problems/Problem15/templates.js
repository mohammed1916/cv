// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sorted fix-one, two-pointer method: sort, fix the first value, then close the rest with two pointers.

const SIMILAR = [
  { number: 16, title: '3Sum Closest', relation: 'variation_of', pattern: 'same sort and two-pointer sweep, but track the sum nearest to a target instead of an exact zero' },
  { number: 18, title: '4Sum', relation: 'variation_of', pattern: 'fix two values in nested loops, then run the same two-pointer sweep on the rest' },
  { number: 167, title: 'Two Sum II - Input Array Is Sorted', relation: 'prerequisite_for', pattern: 'the inner two-pointer step on a sorted array, with a fixed target' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a hash lookup for the complement, which avoids sorting when the indices are not needed in order' },
];

const CODE = `def three_sum(nums):
    nums = sorted(nums)
    result = []
    for i in range(len(nums) - 2):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        l, r = i + 1, len(nums) - 1
        while l < r:
            s = nums[i] + nums[l] + nums[r]
            if s == 0:
                result.append([nums[i], nums[l], nums[r]])
                l += 1
                while l < r and nums[l] == nums[l - 1]:
                    l += 1
            elif s < 0:
                l += 1
            else:
                r -= 1
    return result
`;

export const template = {
  category: 'Two pointers',
  pattern: 'Fix one value, close with two pointers',
  templateName: 'sorted-fix-one-two-pointers',
  title: '3Sum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target value', text: 'Replace the zero in the sum test with the target. The pointer moves stay the same.' },
    { name: 'Number of picks', text: 'Each extra pick adds one more fixed loop, so four picks need two fixed values before the pointers.' },
    { name: 'Distinct output', text: 'Skip equal neighbours at the fixed position and after a match, so each distinct answer appears once.' },
  ],
  patterns: [
    { name: 'Sort first', text: 'Sorting puts equal values side by side, so duplicates and monotone pointer moves become simple checks.' },
    { name: 'Pointer direction', text: 'A small sum needs a larger left value, and a large sum needs a smaller right value.' },
    { name: 'Skip repeats', text: 'Skip repeated values at the fixed position and at the left pointer, so each triple is reported once.' },
  ],
};

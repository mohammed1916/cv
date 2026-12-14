// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def count_even_odd_ratio(nums, a, b):\n    count = 0\n    for left in range(len(nums)):\n        evens = 0\n        odds = 0\n        for right in range(left, len(nums)):\n            if nums[right] % 2 == 0:\n                evens += 1\n            else:\n                odds += 1\n            if odds >= 1 and evens * b <= a * odds:\n                count += 1\n    return count\n";

export const template = {
  category: "Array",
  pattern: "Array + Prefix Sum",
  templateName: "count-subarrays-with-even-odd-ratio-i",
  title: "Count Subarrays With Even Odd Ratio I",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Extend each subarray to the right, keeping even and odd counts; a subarray counts when it has an odd value and its even-to-odd ratio is at most a/b, compared without division." }],
};

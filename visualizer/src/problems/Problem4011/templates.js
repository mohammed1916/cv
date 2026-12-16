// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def count_even_odd_ratio(nums, a, b):\n    count = 0\n    for left in range(len(nums)):\n        evens = 0\n        odds = 0\n        for right in range(left, len(nums)):\n            if nums[right] % 2 == 0:\n                evens += 1\n            else:\n                odds += 1\n            if odds >= 1 and evens * b <= a * odds:\n                count += 1\n    return count\n";

export const template = {
  category: "Array",
  pattern: "Array + Prefix Sum",
  templateName: "count-subarrays-with-even-odd-ratio-i",
  title: "Count Subarrays With Even Odd Ratio I",
  similarProblems: [
    { number: 525, title: "Contiguous Array", relation: "similar_to", pattern: "subarrays judged by a ratio of two kinds of value" },
    { number: 930, title: "Binary Subarrays With Sum", relation: "similar_to", pattern: "count subarrays by a counter kept while extending" },
    { number: 560, title: "Subarray Sum Equals K", relation: "similar_to", pattern: "count subarrays that meet a condition" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Different ratio", text: "Change a and b; the cross-multiplied test avoids any division." },
    { name: "Need an odd value", text: "Here at least one odd value is required so the ratio is defined. Drop that check if zero odds is allowed." },
    { name: "Faster counting", text: "For a fixed ratio, turn each value into a weight and use prefix sums with a hash map." },
  ],
  patterns: [
    { name: "Extend to the right", text: "Fix a left end, add one value at a time, and update the even and odd counts." },
    { name: "Compare without division", text: "Test evens * b <= a * odds so no fraction is needed." },
    { name: "No odds", text: "A window with no odd value is never counted." },
  ],
};

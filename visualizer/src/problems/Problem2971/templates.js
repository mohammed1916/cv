// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 976, title: "Largest Perimeter Triangle", relation: "similar_to", pattern: "sort, then test the largest side against the rest" },
  { number: 560, title: "Subarray Sum Equals K", relation: "general_pattern", pattern: "running sums to answer range questions" },
];

const CODE = "def largest_perimeter(nums):\n    nums.sort()\n    total = sum(nums[:2])\n    best = -1\n    for x in nums[2:]:\n        if x < total:             # polygon condition: longest side below the sum of the rest\n            best = total + x\n        total += x\n    return best\n";

export const template = {
  category: "Prefix Sum",
  pattern: "Sort then prefix sums for the largest polygon",
  templateName: "sorted-prefix-polygon",
  title: "Find Polygon With the Largest Perimeter",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Polygon rule", text: "The longest side must be smaller than the sum of the others." },
    { name: "Sorted sides", text: "Sorting makes the longest side the last one." },
    { name: "Running sum", text: "The sum of smaller sides is built as the loop moves." },
  ],
  patterns: [
    { name: "Sort and sum", text: "Sort, then keep a running total." },
    { name: "Test the largest", text: "Only the largest candidate needs the check." },
    { name: "No polygon", text: "Return minus one if no set works." },
  ],
};

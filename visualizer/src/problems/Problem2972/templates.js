// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Fix the kept prefix and count the removable middles with a pointer into the increasing suffix.

const SIMILAR = [
  { number: 2970, title: "Count the Number of Incremovable Subarrays I", relation: "variation_of", pattern: "the same count with a smaller input" },
  { number: 1574, title: "Shortest Subarray to be Removed to Make Array Sorted", relation: "similar_to", pattern: "remove a middle to keep order" },
  { number: 896, title: "Monotonic Array", relation: "general_pattern", pattern: "check that order holds" },
];

const CODE = `def count_incremovable(nums):
    n = len(nums)
    j = n - 1
    while j > 0 and nums[j - 1] < nums[j]:
        j -= 1
    count = 0
    for i in range(n):
        if i > 0 and nums[i - 1] >= nums[i]:
            break
        while j < n and nums[j] <= nums[i]:
            j += 1
        count += n - j + 1
    return count
`;

export const template = {
  category: "Two Pointers",
  pattern: "Fixed prefix with a pointer into the suffix",
  templateName: "fixed-prefix-pointer-count",
  title: "Count incremovable subarrays",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Increase rule", text: "Change the strict order test when equal values are allowed." },
    { name: "Start", text: "Start the pointer from the other side when the suffix is mirrored." },
    { name: "Length", text: "Count lengths instead of starts when asked." },
  ],
  patterns: [
    { name: "Fixed prefix", text: "Each kept prefix is tried in order." },
    { name: "Pointer moves forward", text: "The suffix start only moves right." },
    { name: "Valid join", text: "A removal is valid when the kept sides join in order." },
  ],
};

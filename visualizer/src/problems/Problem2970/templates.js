// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `def incremovable_subarrays(nums):
    def increasing(arr):
        return all(arr[i] < arr[i + 1] for i in range(len(arr) - 1))
    n = len(nums)
    count = 0
    for i in range(n):
        for j in range(i, n):
            rest = nums[:i] + nums[j + 1:]     # remove the subarray nums[i..j]
            if increasing(rest):
                count += 1
    return count
`;

export const template = {
  category: 'Subarrays',
  pattern: 'Remove a block and test the rest',
  templateName: 'remove-block-check',
  title: 'Count the number of incremovable subarrays',
  similarProblems: [
    { number: 1574, title: "Shortest Subarray to be Removed to Make Array Sorted", relation: "similar_to", pattern: "an increasing prefix and suffix limit what is removed" },
    { number: 2972, title: "Count the Number of Incremovable Subarrays II", relation: "variation_of", pattern: "same task at larger size" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Strictness", text: "Use <= in the check when equal neighbours are allowed." },
    { name: "Faster check", text: "Precompute the increasing prefix and suffix lengths to avoid rebuilding each array." },
  ],
  patterns: [
    { name: "Remove then check", text: "Each candidate removes a contiguous block, then the rest is tested." },
    { name: "Brute first", text: "Start with the direct check so the rule is clear before optimising." },
    { name: "Increasing prefix", text: "Find the longest strictly increasing prefix and suffix first." },
  ],
};

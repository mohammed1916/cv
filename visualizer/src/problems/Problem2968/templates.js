// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `def max_frequency_score(nums, k):
    nums = sorted(nums)
    prefix = [0]
    for v in nums:
        prefix.append(prefix[-1] + v)
    best = 0
    left = 0
    for right in range(len(nums)):
        target = nums[right]
        # cost to raise every value in the window to target
        while (right - left + 1) * target - (prefix[right + 1] - prefix[left]) > k:
            left += 1
        best = max(best, right - left + 1)
    return best
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Sorted window with a cost budget',
  templateName: 'sorted-window-cost-budget',
  title: 'Apply operations to maximize frequency score',
  similarProblems: [
    { number: 1838, title: "Frequency of the Most Frequent Element", relation: "similar_to", pattern: "sort and slide a window under a budget" },
    { number: 462, title: "Minimum Moves to Equal Array Elements II", relation: "similar_to", pattern: "cost to reach the median" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Cost model", text: "Change the window cost formula to the rule in the question." },
    { name: "Score", text: "Count distinct values or the window length depending on the score rule." },
  ],
  patterns: [
    { name: "Sorted window", text: "Sorting makes the target the largest value in the window, so the cost is simple." },
    { name: "Prefix sums", text: "Window sums come from prefix sums in constant time." },
    { name: "Cost to median", text: "The cost to equalise a window is the sum of distances to its median, from prefix sums." },
  ],
};

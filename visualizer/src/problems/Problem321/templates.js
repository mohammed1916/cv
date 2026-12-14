// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy pick per source: the largest subsequence of each array comes from a monotonic stack, then the two picks are merged greedily.

const SIMILAR = [
  { number: 402, title: "Remove K Digits", relation: 'similar_to', pattern: "a monotonic stack that drops a larger digit when a smaller one arrives" },
  { number: 1673, title: "Find the Most Competitive Subsequence", relation: 'variation_of', pattern: "keep the largest subsequence of a fixed length from one array" },
  { number: 88, title: "Merge Sorted Array", relation: 'similar_to', pattern: "merge two ordered sequences by always taking the larger head" },
];

const CODE = `class Solution:
    def maxNumber(self, nums1: List[int], nums2: List[int], k: int) -> List[int]:
        def best_single(nums, t):
            drop = len(nums) - t
            stack = []
            for d in nums:
                while drop and stack and stack[-1] < d:
                    stack.pop(); drop -= 1
                stack.append(d)
            return stack[:t]
        def merge(a, b):
            out = []
            while a or b:
                if a > b: out.append(a.pop(0))
                else: out.append(b.pop(0))
            return out
        best = []
        for t in range(max(0, k - len(nums2)), min(k, len(nums1)) + 1):
            cand = merge(best_single(nums1, t), best_single(nums2, k - t))
            best = max(best, cand)
        return best
`;

export const template = {
  category: "Greedy",
  pattern: "Monotonic stack per source, then a greedy merge",
  templateName: "monotonic-pick-and-merge",
  title: "Create maximum number",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "One array only", text: "The monotonic stack alone gives the answer for a single array of length k." },
    { name: "Three arrays", text: "Split k among three sources and merge pairwise." },
    { name: "Smallest number", text: "Reverse the comparison in the stack so smaller digits are kept." },
  ],
  patterns: [
    { name: "Split the length", text: "Try each way to share k between the two arrays; the best shares are checked in turn." },
    { name: "Stack keeps the big digits", text: "Popping smaller digits when a larger one arrives keeps the largest subsequence of a fixed length." },
  ],
};

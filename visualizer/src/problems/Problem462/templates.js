// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the median: the cost of making every value equal is smallest at the median, because it balances the distances on both sides.

const SIMILAR = [
  { number: 453, title: "Minimum Moves to Equal Array Elements", relation: 'variation_of', pattern: "each move changes one value; the target is set by the minimum rather than the median" },
  { number: 215, title: "Kth Largest Element in an Array", relation: 'similar_to', pattern: "pick a position in sorted order without sorting everything" },
  { number: 1846, title: "Maximum Element After Decreasing and Rearranging", relation: 'similar_to', pattern: "sort then greedily decide each value against its neighbour" },
];

const CODE = `class Solution:
    def minMoves2(self, nums: List[int]) -> int:
        nums = sorted(nums)
        mid = nums[len(nums) // 2]
        return sum(abs(x - mid) for x in nums)
`;

export const template = {
  category: "Sorting and median",
  pattern: "Sort and move every value to the median",
  templateName: "median-target",
  title: "Minimum moves to equal array elements II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Quadratic cost", text: "Squared distances move the best target to the mean, not the median." },
    { name: "Weighted values", text: "Use the weighted median, the point where the total weight on each side is half." },
    { name: "Moves that change two values", text: "Each move changes two values at once, so the cost becomes half the distance sum." },
  ],
  patterns: [
    { name: "The median balances distances", text: "Moving the target one step toward the heavy side changes the total by the difference in counts." },
    { name: "Sort first", text: "Once sorted, the middle value is the target without any search." },
  ],
};

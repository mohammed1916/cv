// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `def sum_of_squares_of_distinct_counts(nums):
    # tree stores, over left ends, the sum of squared distinct counts
    # lazy add applies when a value's last-seen position moves
    MOD = 10**9 + 7
    n = len(nums)
    last = {}
    tree = SegmentTreeWithLazyAdd(n)   # assumed helper: range add, range sum
    total = 0
    for r, v in enumerate(nums):
        prev = last.get(v, -1)
        tree.add(prev + 1, r, 1)        # subarrays starting in (prev, r] gain one distinct value
        last[v] = r
        total = (total + tree.sum_of_squares(0, r)) % MOD
    return total
`;

export const template = {
  category: 'Segment Trees',
  pattern: 'Sweep right end with range updates',
  templateName: 'sweep-with-lazy-segment-tree',
  title: 'Sum of squares of distinct counts over subarrays',
  similarProblems: [
    { number: 2913, title: "Subarrays Distinct Element Sum of Squares I", relation: "variation_of", pattern: "the brute-force version" },
    { number: 828, title: "Count Unique Characters of All Substrings", relation: "similar_to", pattern: "contribution of each element by last occurrence" },
    { number: 2262, title: "Total Appeal of A String", relation: "similar_to", pattern: "track the last position of each value" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Aggregate", text: "Store sums or maxima in each node depending on the question." },
    { name: "Update rule", text: "Replace the range add with the update that matches the value change." },
  ],
  patterns: [
    { name: "Last occurrence", text: "Each value only changes the range after its previous occurrence." },
    { name: "Right-end sweep", text: "Add one right end at a time and record the running total." },
    { name: "Previous occurrence", text: "When x appears at i, every start after its previous position gains one distinct value." },
  ],
};

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: count by sign with bounds. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 35, title: "Search Insert Position", relation: "similar_to", pattern: "binary search for a boundary" },
  { number: 2148, title: "Count Elements With Strictly Smaller and Greater Elements", relation: "similar_to", pattern: "counts relative to a sorted list" },
  { number: 278, title: "First Bad Version", relation: "similar_to", pattern: "first index where a predicate holds" },
];

const CODE = "def maximum_count(nums):\n    import bisect\n    negatives = bisect.bisect_left(nums, 0)\n    positives = len(nums) - bisect.bisect_right(nums, 0)\n    return max(negatives, positives)\n";

export const template = {
  category: "Binary Search",
  pattern: "Count by sign with bounds",
  templateName: "sign-count-bounds",
  title: "Maximum Count of Positive Integer and Negative Integer",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Positive count", text: "Count values greater than zero." },
    { name: "Negative count", text: "Count values less than zero." },
    { name: "Zero", text: "Zero counts toward neither side." },
  ],
  patterns: [
    { name: "Sorted boundary", text: "In a sorted list the sign boundary is found by binary search." },
    { name: "Max of two counts", text: "Return whichever count is larger." },
  ],
};

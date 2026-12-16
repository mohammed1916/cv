// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Remove whole copies of the array from the target, then find the shortest window with the leftover sum in two copies.

const SIMILAR = [
  { number: 209, title: "Minimum Size Subarray Sum", relation: "similar_to", pattern: "shortest window with a target sum" },
  { number: 560, title: "Subarray Sum Equals K", relation: "general_pattern", pattern: "prefix sums and a target" },
  { number: 918, title: "Maximum Sum Circular Subarray", relation: "general_pattern", pattern: "circular arrays as two copies" },
];

const CODE = `def min_size_infinite(nums, target):
    total = sum(nums)
    n = len(nums)
    rest = target % total
    if rest == 0:
        return (target // total) * n
    best = float("inf")
    left = 0
    window = 0
    doubled = nums + nums
    for right, x in enumerate(doubled):
        window += x
        while window > rest:
            window -= doubled[left]
            left += 1
        if window == rest:
            best = min(best, right - left + 1)
    if best == float("inf"):
        return -1
    return best + (target // total) * n
`;

export const template = {
  category: "Sliding Window",
  pattern: "Remove full copies then window the rest",
  templateName: "circular-window-remainder",
  title: "Minimum size subarray in an infinite array",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Copies", text: "Use three copies when the window may span more copies." },
    { name: "Target sign", text: "Adjust the remainder for negative targets." },
    { name: "Answer", text: "Add the full copies back at the end." },
  ],
  patterns: [
    { name: "Remove full copies", text: "The whole array sum is removed first." },
    { name: "Two copies suffice", text: "A remainder window never needs more than two copies." },
    { name: "Shrink from left", text: "The window shrinks when it passes the target." },
  ],
};

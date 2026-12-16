// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 986, title: "Interval List Intersections", relation: "similar_to", pattern: "compare sorted intervals with two pointers" },
  { number: 452, title: "Minimum Number of Arrows to Burst Balloons", relation: "general_pattern", pattern: "greedy over sorted ranges" },
];

const CODE = "def max_coins(bags, k):\n    bags.sort()\n    best = cur = left = 0\n    for right in range(len(bags)):\n        cur += coins(bags[right])\n        while bags[right] - bags[left] >= k:\n            cur -= coins(bags[left])\n            left += 1\n        best = max(best, cur)\n    return best\n";

export const template = {
  category: "Greedy",
  pattern: "Sliding window of sorted intervals",
  templateName: "interval-sliding-greedy",
  title: "Maximum Coins From K Consecutive Bags",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Window", text: "A window covers k consecutive bags." },
    { name: "Coins", text: "Each bag adds its coins to the window." },
    { name: "Maximum", text: "The best window is kept." },
  ],
  patterns: [
    { name: "Sorted sweep", text: "Sort the bags, then slide." },
    { name: "Shrink", text: "Drop old bags that fall out." },
    { name: "Running total", text: "Keep the current total." },
  ],
};

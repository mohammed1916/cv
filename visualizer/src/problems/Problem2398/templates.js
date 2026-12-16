// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: sorted window with cost bound. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1438, title: "Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit", relation: "similar_to", pattern: "monotonic deques bound a window" },
  { number: 239, title: "Sliding Window Maximum", relation: "similar_to", pattern: "monotonic deque for maximum" },
  { number: 862, title: "Shortest Subarray with Sum at Least K", relation: "similar_to", pattern: "monotonic deque over prefix sums" },
];

const CODE = "from collections import deque\n\ndef maximum_robots(charge_times, running_costs, budget):\n    best = 0\n    left = 0\n    running_total = 0\n    window = deque()\n    for right in range(len(charge_times)):\n        running_total += running_costs[right]\n        while window and charge_times[window[-1]] <= charge_times[right]:\n            window.pop()\n        window.append(right)\n        while left <= right and charge_times[window[0]] + (right - left + 1) * running_total > budget:\n            running_total -= running_costs[left]\n            if window[0] == left:\n                window.popleft()\n            left += 1\n        best = max(best, right - left + 1)\n    return best\n";

export const template = {
  category: "Sliding Window",
  pattern: "Sorted window with cost bound",
  templateName: "window-cost-bound",
  title: "Maximum Number of Robots Within Budget",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Cost", text: "Each robot has a running cost and a per-robot charge." },
    { name: "Budget", text: "The total cost of the window must be within budget." },
    { name: "Window size", text: "Binary search the number of robots that fit." },
  ],
  patterns: [
    { name: "Max deque", text: "A deque tracks the window maximum in constant time." },
    { name: "Binary search on size", text: "Check each candidate window size with the deque." },
  ],
};

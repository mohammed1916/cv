// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: choose thresholds greedily. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 45, title: "Jump Game II", relation: "similar_to", pattern: "greedy choices" },
  { number: 621, title: "Task Scheduler", relation: "similar_to", pattern: "greedy by limits" },
];

const CODE = "import heapq\n\n\ndef max_total_sum(nums, threshold):\n    n = len(nums)\n    total = 0\n    available = []\n    for step in range(1, n + 1):\n        for i in range(n):\n            if threshold[i] == step:\n                heapq.heappush(available, (-nums[i], i))\n        if not available:\n            break\n        neg, i = heapq.heappop(available)\n        total += -neg\n    return total\n\n\nif __name__ == \"__main__\":\n    import json\n    import sys\n    data = json.loads(sys.stdin.read())\n    print(json.dumps(max_total_sum(data[\"nums\"], data[\"threshold\"])))\n";

export const template = {
  category: "Greedy",
  pattern: "Choose thresholds greedily",
  templateName: "threshold-greedy-sum",
  title: "Maximum Total Sum with Threshold Constraints",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Threshold", text: "A value is taken only when it meets the threshold." },
    { name: "Sum", text: "The answer is the maximum total." },
    { name: "Constraint", text: "Each choice affects later options." },
  ],
  patterns: [
    { name: "Sort values", text: "Sort to test options in order." },
    { name: "Greedy take", text: "Take the largest value that fits." },
  ],
};

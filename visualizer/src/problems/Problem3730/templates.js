// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: jump sums with sorted heights. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 45, title: "Jump Game II", relation: "similar_to", pattern: "greedy jumps" },
  { number: 55, title: "Jump Game", relation: "similar_to", pattern: "reach with jumps" },
];

const CODE = "def max_calories(heights):\n    values = sorted(heights)\n    lo, hi = 0, len(values) - 1\n    current, total, take_highest = 0, 0, True\n    while lo <= hi:\n        if take_highest:\n            nxt = values[hi]\n            hi -= 1\n        else:\n            nxt = values[lo]\n            lo += 1\n        total += (current - nxt) ** 2\n        current = nxt\n        take_highest = not take_highest\n    return total\n\n\nif __name__ == \"__main__\":\n    import json\n    import sys\n    print(json.dumps(max_calories(json.loads(sys.stdin.read()))))\n";

export const template = {
  category: "Greedy",
  pattern: "Jump sums with sorted heights",
  templateName: "jump-sums-sorted",
  title: "Maximum Calories Burnt from Jumps",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Jump", text: "Each jump moves to a later index." },
    { name: "Calories", text: "Each landing adds calories." },
    { name: "Maximum", text: "The answer is the largest total calories." },
  ],
  patterns: [
    { name: "Greedy choices", text: "Take the best landing when possible." },
    { name: "Track the best", text: "Keep the best total so far." },
  ],
};

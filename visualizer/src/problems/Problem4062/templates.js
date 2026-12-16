// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: transform with pair operations. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 189, title: "Rotate Array", relation: "similar_to", pattern: "sequential array changes" },
  { number: 1, title: "Two Sum", relation: "similar_to", pattern: "pair lookups" },
];

const CODE = "def can_transform(source, target):\n    if sum(source) != sum(target):\n        return False\n    current = list(source)\n    last = len(current) - 1\n    for k in range(last):\n        delta = current[k] + current[last] - target[k]\n        current[k] = target[k]\n        current[last] = delta\n    return current[last] == target[last]\n\n\nif __name__ == \"__main__\":\n    import json\n    import sys\n    data = json.loads(sys.stdin.read())\n    print(can_transform(data[\"source\"], data[\"target\"]))\n";

export const template = {
  category: "Array",
  pattern: "Transform with pair operations",
  templateName: "pair-operations-transform",
  title: "Transform Array Using Pair Operations",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Pair", text: "Operations act on adjacent pairs." },
    { name: "Result", text: "The transformed array is returned." },
    { name: "Order", text: "Operations apply in order." },
  ],
  patterns: [
    { name: "Apply in order", text: "Each pair operation runs left to right." },
    { name: "Track changes", text: "Record values as they change." },
  ],
};

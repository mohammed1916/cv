// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: smallest index sum among matches. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: "similar_to", pattern: "lookup of matching values" },
  { number: 599, title: "Minimum Index Sum of Two Lists", relation: "similar_to", pattern: "index sums across lists" },
];

const CODE = "def minimum_index_sum(nums1, nums2):\n    first = {}\n    for j, value in enumerate(nums2):\n        first.setdefault(value, j)\n    best = None\n    answer = []\n    seen = set()\n    for i, value in enumerate(nums1):\n        if value in seen:\n            continue\n        seen.add(value)\n        if value not in first:\n            continue\n        total = i + first[value]\n        if best is None or total < best:\n            best = total\n            answer = [value]\n        elif total == best:\n            answer.append(value)\n    return sorted(answer)\n\n\nif __name__ == \"__main__\":\n    import json\n    import sys\n    data = json.loads(sys.stdin.read())\n    print(json.dumps(minimum_index_sum(data[\"nums1\"], data[\"nums2\"])))\n";

export const template = {
  category: "Hash Table",
  pattern: "Smallest index sum among matches",
  templateName: "smallest-index-sum",
  title: "Minimum Index Sum of Common Elements",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Common", text: "Values present in both lists count." },
    { name: "Index sum", text: "The sum of both indices is the score." },
    { name: "Ties", text: "All ties with the minimum sum are returned." },
  ],
  patterns: [
    { name: "Index map", text: "Map each value to its index." },
    { name: "Track the minimum", text: "Collect values that match the least sum." },
  ],
};

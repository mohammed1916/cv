// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1814, title: "Count Nice Pairs in an Array", relation: "similar_to", pattern: "a value minus its index as a key" },
  { number: 1512, title: "Number of Good Pairs", relation: "similar_to", pattern: "count equal keys with a map" },
];

const CODE = "def bad_pairs(nums):\n    total = len(nums) * (len(nums) - 1) // 2\n    count = Counter()\n    good = 0\n    for i, v in enumerate(nums):\n        key = v - i\n        good += count[key]\n        count[key] += 1\n    return total - good\n";

export const template = {
  category: "Hash Map",
  pattern: "Count pairs by a shifted difference",
  templateName: "difference-count-pairs",
  title: "Count Number of Bad Pairs",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Key shift", text: "A pair is good when nums[j] - j equals nums[i] - i." },
    { name: "Total", text: "Start from all pairs and subtract the good ones." },
    { name: "Index order", text: "Earlier indices are stored before later ones are checked." },
  ],
  patterns: [
    { name: "Complement count", text: "Count what does not match, not what does." },
    { name: "Single pass", text: "Each element is checked against past keys." },
    { name: "Map of keys", text: "A map counts how often each key appeared." },
  ],
};

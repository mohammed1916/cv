// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 76, title: "Minimum Window Substring", relation: "similar_to", pattern: "a window that covers required counts" },
  { number: 567, title: "Permutation in String", relation: "general_pattern", pattern: "fixed window with count matching" },
];

const CODE = "def count_substrings(word, target):\n    need = Counter(target)\n    missing = len(need)\n    left = 0\n    total = 0\n    for right, ch in enumerate(word):\n        update_need(need, ch, -1)\n        if need[ch] == 0:\n            missing -= 1\n        while missing == 0:\n            total += len(word) - right   # all longer ends also work\n            update_need(need, word[left], +1)\n            if need[word[left]] == 1:\n                missing += 1\n            left += 1\n    return total\n";

export const template = {
  category: "Sliding Window",
  pattern: "Count windows that contain a multiset",
  templateName: "window-contains-counts",
  title: "Count Substrings That Can Be Rearranged to Contain a String II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Covering", text: "A window must hold every required letter." },
    { name: "Extend", text: "Once valid, every longer end is also valid." },
    { name: "Shrink", text: "The left end moves to count more starts." },
  ],
  patterns: [
    { name: "Sliding cover", text: "Track how many needs are unmet." },
    { name: "Count all ends", text: "Add the number of valid endings at once." },
    { name: "Two pointers", text: "Left and right move forward only." },
  ],
};

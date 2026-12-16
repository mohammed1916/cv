// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1782, title: "Count Pairs Of Nodes", relation: "similar_to", pattern: "count pairs of nodes by a shared property" },
  { number: 336, title: "Palindrome Pairs", relation: "general_pattern", pattern: "match prefixes and suffixes by parity" },
];

const CODE = "def palindrome_paths(parent, s):\n    # each node stores the parity mask of letters on its root path\n    mask = [0] * n\n    count = Counter()\n    stack = [0]\n    while stack:\n        v = stack.pop()\n        mask[v] = mask[parent[v]] ^ bit(s[v])\n        count[mask[v]] += 1\n        stack.extend(children[v])\n    return count_pairs(count)\n";

export const template = {
  category: "Tree",
  pattern: "Parity mask along root paths",
  templateName: "parity-mask-tree-pairs",
  title: "Count Paths That Can Form a Palindrome in a Tree",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Palindrome rule", text: "A path reads as a palindrome when at most one letter count is odd." },
    { name: "Mask", text: "Each letter flips one bit in the mask." },
    { name: "Pairs", text: "Two nodes with the same mask, or masks one bit apart, form a path." },
  ],
  patterns: [
    { name: "Prefix XOR", text: "Store the parity of letters from the root." },
    { name: "Count keys", text: "Frequencies of masks give pairs fast." },
    { name: "Tree walk", text: "A walk from the root fills each node." },
  ],
};

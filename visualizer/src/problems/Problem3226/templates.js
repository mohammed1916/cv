// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: bit difference count. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 2749, title: "Minimum Operations to Make the Integer Zero", relation: "similar_to", pattern: "bit counts drive the operations" },
  { number: 191, title: "Number of 1 Bits", relation: "similar_to", pattern: "count set bits" },
];

const CODE = "def bit_changes(n, k):\n    changes = 0\n    for bit in range(max(n, k).bit_length()):\n        nb = (n >> bit) & 1\n        kb = (k >> bit) & 1\n        if kb and not nb:\n            return -1\n        if nb and not kb:\n            changes += 1\n    return changes\n";

export const template = {
  category: "Bit Manipulation",
  pattern: "Bit difference count",
  templateName: "bit-difference-count",
  title: "Number of Bit Changes to Make Two Integers Equal",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Bit change", text: "A change flips one bit of a number." },
    { name: "Difference", text: "Bits that differ between the two values must flip." },
    { name: "Impossible", text: "If the bits cannot be aligned, the answer is -1." },
  ],
  patterns: [
    { name: "XOR the values", text: "Set bits of the XOR are the differing bits." },
    { name: "Count the differences", text: "Count the set bits in the XOR." },
  ],
};

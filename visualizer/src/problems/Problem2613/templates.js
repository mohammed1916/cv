// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: pair search by value. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: "similar_to", pattern: "lookup of the complement" },
  { number: 532, title: "K-diff Pairs in an Array", relation: "similar_to", pattern: "pairs found with a count map" },
];

const CODE = "${PY.join('\\n')}\\n\n";

export const template = {
  category: "Hash Table",
  pattern: "Pair search by value",
  templateName: "pair-search-value",
  title: "Beautiful Pairs",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Beautiful pair", text: "A pair is beautiful when its two values are equal in value distance." },
    { name: "Closest pair", text: "The answer is the pair with the smallest distance." },
    { name: "Tie break", text: "Ties follow the earliest indices." },
  ],
  patterns: [
    { name: "Index by value", text: "Store the positions of each value." },
    { name: "Scan for the closest", text: "Check neighbours in position order." },
  ],
};

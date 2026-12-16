// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: trie prefix counts. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 208, title: "Implement Trie (Prefix Tree)", relation: "similar_to", pattern: "trie with a count on each node" },
  { number: 1804, title: "Implement Trie II (Prefix Tree)", relation: "variation_of", pattern: "trie with prefix counts" },
  { number: 14, title: "Longest Common Prefix", relation: "similar_to", pattern: "shared prefix over a set of strings" },
];

const CODE = "def sum_prefix_scores(words):\nchildren\npass\nterminal\n";

export const template = {
  category: "Trie",
  pattern: "Trie prefix counts",
  templateName: "trie-prefix-counts",
  title: "Sum of Prefix Scores of Strings",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Prefix score", text: "Each word's score is how many words share each of its prefixes." },
    { name: "Count per node", text: "Each node counts the words passing through it." },
    { name: "Sum", text: "A word's score sums counts along its path." },
  ],
  patterns: [
    { name: "Insert once", text: "Insert every word, incrementing counts along the path." },
    { name: "Walk again", text: "Walk each word and add the counts seen on its path." },
  ],
};

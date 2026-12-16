// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1092, title: "Shortest Common Supersequence", relation: "similar_to", pattern: "merge two strings with a DP table" },
  { number: 76, title: "Minimum Window Substring", relation: "general_pattern", pattern: "count required letters in a window" },
];

const CODE = "def frequencies(words):\n    out = {}\n    for word in words:\n        shortest = shortest_supersequence(word)\n        out[word] = count_letters(shortest)\n    return out\n";

export const template = {
  category: "String",
  pattern: "Shortest supersequence with frequency counts",
  templateName: "supersequence-frequency",
  title: "Frequencies of Shortest Supersequences",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Shortest", text: "Each word has a shortest super-sequence." },
    { name: "Count", text: "Letter counts describe the result." },
    { name: "Words", text: "Each word gets its own answer." },
  ],
  patterns: [
    { name: "Per item", text: "Solve each word separately." },
    { name: "Letter counts", text: "Frequencies are compared." },
    { name: "Greedy merge", text: "Keep the shortest merge." },
  ],
};

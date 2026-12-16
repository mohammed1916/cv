// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Store the reversed container words in a trie, keeping at each node the shortest word (earliest on a tie) that passes through it.

const SIMILAR = [
  { number: 14, title: "Longest Common Prefix", relation: "similar_to", pattern: "the same walk on the prefix side" },
  { number: 208, title: "Implement Trie (Prefix Tree)", relation: "similar_to", pattern: "a trie of words" },
  { number: 1032, title: "Stream of Characters", relation: "general_pattern", pattern: "a reversed trie for suffix matches" },
];

const CODE = `def longest_suffix_queries(words, queries):
    root = {"best": None}
    for idx, w in enumerate(words):
        node = root
        for ch in reversed(w):
            node = node.setdefault(ch, {"best": None})
            if node["best"] is None or better(idx, node["best"], words):
                node["best"] = idx
    answer = []
    for q in queries:
        node = root
        for ch in reversed(q):
            if ch not in node:
                break
            node = node[ch]
        answer.append(node["best"])
    return answer
`;

export const template = {
  category: "Trie",
  pattern: "Reversed trie with the best word per node",
  templateName: "reversed-trie-best-node",
  title: "Longest common suffix queries",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Tie rule", text: "Change the preference when a tie is broken another way." },
    { name: "Prefix version", text: "Drop the reversal to match prefixes instead of suffixes." },
    { name: "Empty query", text: "Return the root best when the query is empty." },
  ],
  patterns: [
    { name: "Reverse the key", text: "Reversing the words turns a suffix into a prefix." },
    { name: "Best per node", text: "Each node keeps its shortest word so lookups are immediate." },
    { name: "Walk as far as it goes", text: "The walk stops at the first missing letter." },
  ],
};

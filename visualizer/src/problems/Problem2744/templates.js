// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count pairs of distinct two-letter words where one word is the reverse of the other.

const SIMILAR = [
  { number: 2506, title: "Count Pairs Of Similar Strings", relation: "similar_to", pattern: "normalise each word, then count matches" },
  { number: 49, title: "Group Anagrams", relation: "general_pattern", pattern: "group by a canonical key" },
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "look up a partner in a hash map" },
];

const CODE = `def max_string_pairs(words):
    seen = set()
    pairs = 0
    for w in words:
        if w[::-1] in seen:
            pairs += 1
            seen.discard(w[::-1])
        else:
            seen.add(w)
    return pairs
`;

export const template = {
  category: "Hash Table",
  pattern: "Count a word against its reverse",
  templateName: "reverse-pair-count",
  title: "Maximum number of string pairs",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Word length", text: "Change the reverse rule for longer words." },
    { name: "Equal words", text: "Count identical words when they should pair." },
    { name: "Output", text: "Return the pairs when the statement asks for them." },
  ],
  patterns: [
    { name: "Partner lookup", text: "Each word checks for its reverse among the words already seen." },
    { name: "Use each once", text: "A word that pairs is removed so it is not reused." },
    { name: "One pass", text: "The set answers each lookup in constant time." },
  ],
};

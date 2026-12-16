// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: word occurrence counts. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 819, title: "Most Common Word", relation: "similar_to", pattern: "word frequencies" },
  { number: 1002, title: "Find Common Characters", relation: "similar_to", pattern: "counts across words" },
];

const CODE = "def count_valid_word_occurrences(chunks, queries):\n    s = ''.join(chunks)\n    counts = {}\n    current = ''\n    n = len(s)\n\n    def is_letter(c):\n        return 'a' <= c <= 'z'\n\n    for i, ch in enumerate(s):\n        if is_letter(ch):\n            current += ch\n        elif ch == '-' and 0 < i < n - 1 and is_letter(s[i - 1]) and is_letter(s[i + 1]):\n            current += ch\n        else:\n            if current != '':\n                counts[current] = counts.get(current, 0) + 1\n            current = ''\n    if current != '':\n        counts[current] = counts.get(current, 0) + 1\n    return [counts.get(q, 0) for q in queries]\n";

export const template = {
  category: "String",
  pattern: "Word occurrence counts",
  templateName: "word-occurrence-counts",
  title: "Count Valid Word Occurrences",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Word", text: "A word appears as a separate token." },
    { name: "Occurrence", text: "Count occurrences per word." },
    { name: "Valid", text: "Only valid words are counted." },
  ],
  patterns: [
    { name: "Tokenise", text: "Split text into words." },
    { name: "Count valid words", text: "Count only words that pass the rule." },
  ],
};

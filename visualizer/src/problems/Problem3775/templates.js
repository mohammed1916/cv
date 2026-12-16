// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: count vowels per word. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1408, title: "String Matching in an Array", relation: "similar_to", pattern: "word-level checks" },
  { number: 58, title: "Length of Last Word", relation: "similar_to", pattern: "word scan" },
];

const CODE = "def reverse_words(s):\n    words = s.split(' ')\n    target = sum(1 for ch in words[0] if ch in 'aeiou')\n    out = [words[0]]\n    for word in words[1:]:\n        count = sum(1 for ch in word if ch in 'aeiou')\n        if count == target:\n            out.append(word[::-1])\n        else:\n            out.append(word)\n    return ' '.join(out)\n";

export const template = {
  category: "String",
  pattern: "Count vowels per word",
  templateName: "vowel-count-words",
  title: "Reverse Words With Same Vowel Count",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Word", text: "Words are separated by spaces." },
    { name: "Vowels", text: "Count vowels in each word." },
    { name: "Reverse", text: "Words with matching counts swap order." },
  ],
  patterns: [
    { name: "Split words", text: "Split the string into words." },
    { name: "Compare counts", text: "Compare vowel counts per word." },
  ],
};

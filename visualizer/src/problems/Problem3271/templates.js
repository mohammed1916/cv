// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 2138, title: "Divide a String Into Groups of Size k", relation: "similar_to", pattern: "split a string into equal blocks" },
  { number: 1945, title: "Sum of Digits of String After Convert", relation: "similar_to", pattern: "letters turned into numbers and summed" },
];

const CODE = "def hash_divided_string(s, k):\n    result = []\n    for start in range(0, len(s), k):\n        total = sum(ord(ch) - ord('a') for ch in s[start:start + k])\n        result.append(chr(ord('a') + total % 26))\n    return ''.join(result)\n";

export const template = {
  category: "String",
  pattern: "Fixed block hashing",
  templateName: "fixed-block-hashing",
  title: "Hash Divided String",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Modulus", text: "Change 26 to the alphabet size the statement uses." },
    { name: "Block size", text: "Change k; the length must be a multiple of k." },
    { name: "Letter value", text: "Change the value of each letter if it does not start at zero." },
  ],
  patterns: [
    { name: "Block walk", text: "Take consecutive blocks of k letters." },
    { name: "Sum mod 26", text: "The hashed letter is the block sum modulo 26." },
  ],
};

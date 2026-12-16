// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def vowel_strings(words, queries):\n    vowels = 'aeiou'\n    prefix = [0]\n    for w in words:\n        good = 1 if w[0] in vowels and w[-1] in vowels else 0\n        prefix.append(prefix[-1] + good)\n    answers = []\n    for l, r in queries:\n        answers.append(prefix[r + 1] - prefix[l])\n    return answers\n";

const SIMILAR = [
  { number: 303, title: 'Range Sum Query - Immutable', relation: 'similar_to', pattern: 'prefix sums answer each range with a subtraction' },
  { number: 1310, title: 'XOR Queries of a Subarray', relation: 'similar_to', pattern: 'prefix table answers range queries' },
];

export const template = {
  category: "String",
  pattern: "String",
  templateName: "count-vowel-strings-in-ranges",
  title: "Count Vowel Strings in Ranges",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Other word test', text: 'A different rule for a good word only changes the test used to fill the prefix.' },
    { name: 'Many ranges', text: 'If the words changed over time, a Fenwick tree replaces the prefix array.' },
  ],
  patterns: [
    { name: 'Prefix counts', text: 'Prefix[i] holds how many good words appear before position i.' },
    { name: 'Subtract for a range', text: 'Answer each query by prefix[r + 1] minus prefix[l].' },
  ],
};

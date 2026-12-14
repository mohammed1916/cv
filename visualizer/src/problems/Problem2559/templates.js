// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def vowel_strings(words, queries):\n    vowels = 'aeiou'\n    prefix = [0]\n    for w in words:\n        good = 1 if w[0] in vowels and w[-1] in vowels else 0\n        prefix.append(prefix[-1] + good)\n    answers = []\n    for l, r in queries:\n        answers.append(prefix[r + 1] - prefix[l])\n    return answers\n";

export const template = {
  category: "String",
  pattern: "String",
  templateName: "count-vowel-strings-in-ranges",
  title: "Count Vowel Strings in Ranges",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Build prefix counts of words that start and end with a vowel, then answer each range with one subtraction." }],
};

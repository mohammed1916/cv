// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Build running counts of vowel words once, then answer each range query with one subtraction.

const SIMILAR = [
  { number: 1768, title: "Merge Strings Alternately", relation: "general_pattern", pattern: "a precomputed pass over a string" },
  { number: 2559, title: "Count Vowel Strings in Ranges", relation: "similar_to", pattern: "prefix counts over words" },
  { number: 303, title: "Range Sum Query - Immutable", relation: "general_pattern", pattern: "prefix sums for range answers" },
];

const CODE = `def vowel_strings_in_range(words, queries):
    vowels = set("aeiou")
    prefix = [0]
    for w in words:
        is_vowel_word = w[0] in vowels and w[-1] in vowels
        prefix.append(prefix[-1] + (1 if is_vowel_word else 0))
    answer = []
    for l, r in queries:
        answer.append(prefix[r + 1] - prefix[l])
    return answer
`;

export const template = {
  category: "String",
  pattern: "Prefix counts answer range queries",
  templateName: "prefix-count-range-query",
  title: "Count vowel strings in a range",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Vowel rule", text: "Change the test when the words are judged by other ends." },
    { name: "Query form", text: "Use a second prefix table when the query asks another count." },
    { name: "Index base", text: "Shift the indices when queries are 1-based." },
  ],
  patterns: [
    { name: "Prefix once", text: "One pass builds every prefix count." },
    { name: "Subtract for ranges", text: "A range count is the difference of two prefixes." },
    { name: "Constant per query", text: "Each query costs constant time." },
  ],
};

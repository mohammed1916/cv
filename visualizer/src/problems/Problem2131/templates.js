// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Build the longest palindrome by joining some of the two-letter words.
import { python } from './algorithm';

const SIMILAR = [
  { number: 409, title: "Longest Palindrome", relation: 'similar_to', pattern: "count character pairs and a centre" },
  { number: 336, title: "Palindrome Pairs", relation: 'similar_to', pattern: "pair words with their reverses" },
  { number: 1400, title: "Construct K Palindrome Strings", relation: 'similar_to', pattern: "pairs and odd centres" },
];

export const template = {
  category: "Hash map",
  pattern: "Counts of words and reverses",
  templateName: "word-reverse-pairs",
  title: "Longest Palindrome by Concatenating Two Letter Words",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Longer words", text: "Match each word with its full reverse." },
    { name: "Count not length", text: "Return the number of pairs." },
  ],
  patterns: [
    { name: "Pair with reverse", text: "Look up the reverse in a counter." },
    { name: "One centre", text: "Allow one self-mirror word in the middle." },
  ],
};

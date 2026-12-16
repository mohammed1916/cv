// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Two pointers",
  pattern: "Subsequence test with ordering",
  templateName: "subsequence-test-with-ordering",
  title: "Longest Word in Dictionary through Deleting",
  similarProblems: [
    { number: 392, title: "Is Subsequence", relation: 'similar_to', pattern: "subsequence test with ordering" },
    { number: 720, title: "Longest Word in Dictionary", relation: 'similar_to', pattern: "subsequence test with ordering" },
  ],
  code: python,
  commonChanges: [
    { name: "Tie break", text: "Change the ordering rule for ties." },
    { name: "Sorting", text: "Sort the dictionary first to take the first match." },
  ],
  patterns: [
    { name: "Pointer match", text: "Walk the string once while advancing the word pointer on matches." },
    { name: "Compare answers", text: "Prefer length, then the smaller word in alphabetical order." },
  ],
};

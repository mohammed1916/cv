// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 2262, title: "Total Appeal of A String", relation: 'similar_to', pattern: "sum over substrings by letter contribution" },
  { number: 907, title: "Sum of Subarray Minimums", relation: 'similar_to', pattern: "count how many subarrays an element decides" },
  { number: 891, title: "Sum of Subsequence Widths", relation: 'similar_to', pattern: "each element contributes by position" },
];

export const template = {
  category: "Counting",
  pattern: "Contribution of each occurrence",
  templateName: "count-unique-characters-of-all-substrings-of-a-given-string",
  title: "Count Unique Characters of All Substrings of a Given String",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Condition", text: "Unique-once here; change the condition for appeal or minimum." },
    { name: "Position lists", text: "Store each letter positions to find its previous and next copy." },
  ],
  patterns: [
    { name: "Gap product", text: "Left choices times right choices counts the substrings." },
    { name: "One pass per letter", text: "Walk the letter occurrence list with sentinels at both ends." },
  ],
};

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: waiting buckets.
import { python } from './algorithm'

const SIMILAR = [
  { number: 392, title: "Is Subsequence", relation: 'similar_to', pattern: "same waiting buckets idea" },
  { number: 524, title: "Longest Word in Dictionary through Deleting", relation: 'similar_to', pattern: "same waiting buckets idea" },
];

export const template = {
  category: "Hashing",
  pattern: "Waiting buckets",
  templateName: "bucket-subsequence",
  title: "Number of Matching Subsequences",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Alternative", text: "Binary search positions of each letter per word." },
    { name: "Bucket key", text: "The next needed letter." },
  ],
  patterns: [
    { name: "One pass over text", text: "All words are advanced together." },
    { name: "Move to next bucket", text: "Advance a word after its letter matches." },
  ],
};

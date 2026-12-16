// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Find the largest number of words in any one sentence.
import { python } from './algorithm';

const SIMILAR = [
  { number: 58, title: "Length of Last Word", relation: 'similar_to', pattern: "count words or characters in a string" },
  { number: 151, title: "Reverse Words in a String", relation: 'similar_to', pattern: "split a sentence on spaces" },
  { number: 1807, title: "Evaluate the Bracket Pairs of a String", relation: 'similar_to', pattern: "scan a string and count its pieces" },
];

export const template = {
  category: "Counting",
  pattern: "One pass with a running best",
  templateName: "running-maximum",
  title: "Maximum Number of Words Found in Sentences",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Smallest instead", text: "Keep the minimum." },
    { name: "Characters not words", text: "Count characters of each sentence instead." },
  ],
  patterns: [
    { name: "Spaces plus one", text: "Count separators instead of splitting." },
    { name: "Running best", text: "Compare each count against the best so far." },
  ],
};

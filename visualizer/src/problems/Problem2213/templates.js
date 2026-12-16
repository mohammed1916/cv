// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 307, title: "Range Sum Query - Mutable", relation: 'similar_to', pattern: "point update with a range answer" },
  { number: 699, title: "Falling Squares", relation: 'similar_to', pattern: "interval updates with a running maximum" },
  { number: 715, title: "Range Module", relation: 'similar_to', pattern: "track intervals as they change" },
];

export const template = {
  category: "Segment tree",
  pattern: "Merge runs after updates",
  templateName: "longest-substring-of-one-repeating-character",
  title: "Longest Substring of One Repeating Character",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Segment tree", text: "A node stores prefix run, suffix run and best run." },
    { name: "Sorted runs", text: "A sorted map of runs works for small inputs." },
  ],
  patterns: [
    { name: "Local merge", text: "An update only affects runs touching one position." },
    { name: "Node combine", text: "Combining children joins their suffix and prefix runs when letters match." },
  ],
};

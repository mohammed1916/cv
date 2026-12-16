// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Check that no letter a appears after any letter b.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1446, title: "Consecutive Characters", relation: 'similar_to', pattern: "one pass over a string" },
  { number: 1869, title: "Longer Contiguous Segments of Ones than Zeros", relation: 'similar_to', pattern: "scan runs in a binary string" },
  { number: 1758, title: "Minimum Changes To Make Alternating Binary String", relation: 'similar_to', pattern: "compare a binary string to a pattern" },
];

export const template = {
  category: "Scan",
  pattern: "Single pass flag",
  templateName: "seen-flag-scan",
  title: "Check if All A's Appears Before All B's",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Three letters", text: "Track the latest allowed state." },
    { name: "Count violations", text: "Count a-after-b pairs instead of failing." },
  ],
  patterns: [
    { name: "State flag", text: "A flag remembers that a b has appeared." },
    { name: "Early exit", text: "Return false at the first violation." },
  ],
};

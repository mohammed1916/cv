// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: "Stream",
  pattern: 'Failure table over a bit stream',
  templateName: "find-pattern-in-infinite-stream-ii",
  title: "Find Pattern in Infinite Stream II",
  similarProblems: [
    { number: 3023, title: 'Find Pattern in Infinite Stream I', relation: 'variation_of', pattern: 'same stream, solved with a window compare' },
    { number: 28, title: 'Find the Index of the First Occurrence in a String', relation: 'similar_to', pattern: 'pattern search by failure table' },
  ],
  code: python,
  commonChanges: [
    { name: 'Report all matches', text: 'After a full match, fall back through the table to keep scanning.' },
    { name: 'Larger alphabet', text: 'The failure table is the same for letters; only the compared symbols change.' },
  ],
  patterns: [
    { name: 'Failure table', text: 'For each prefix, store the longest border so a mismatch jumps instead of restarting.' },
    { name: 'One state', text: 'Only the length matched so far is kept while bits stream in.' },
  ],
};

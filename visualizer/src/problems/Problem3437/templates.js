import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Backtracking",
  pattern: "Backtracking approach",
  templateName: "permutations-iii",
  title: "Permutations III",
  similarProblems: [
    { number: 46, title: 'Permutations', relation: 'similar_to', pattern: 'build every ordering with backtracking' },
    { number: 47, title: 'Permutations II', relation: 'similar_to', pattern: 'skip a value that cannot be used again' },
  ],
  code: python,
  commonChanges: [
    { name: 'Parity rule', text: 'Change the neighbour test to a different compatibility rule; the backtracking is unchanged.' },
    { name: 'Duplicates', text: 'With repeated values, skip a value already tried at this position.' },
    { name: 'Only the count', text: 'To only count, use a DP over used set and last value instead of listing.' },
  ],
  patterns: [{ name: "Permutations III", text: "Build permutations left to right, skipping any value whose parity matches its neighbour; trying values in order yields them sorted." }],
};

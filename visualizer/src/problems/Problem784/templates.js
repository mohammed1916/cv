// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is backtracking with a branch per character: a letter can be lower or upper case, while digits take a single branch.
import { python } from './algorithm';

const SIMILAR = [
  { number: 78, title: 'Subsets', relation: 'similar_to', pattern: 'each element is included or skipped, which is a binary branch per item' },
  { number: 46, title: 'Permutations', relation: 'similar_to', pattern: 'the same recursion with a choice at each position' },
  { number: 17, title: 'Letter Combinations of a Phone Number', relation: 'similar_to', pattern: 'branch over the options for each character' },
];

export const template = {
  category: 'Backtracking',
  pattern: 'Branch per character',
  templateName: 'branch-per-character',
  title: 'Letter case permutation',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Iterative build', text: 'Start with one string and, for each letter, double the list with both cases; no recursion is needed.' },
    { name: 'Only unique results', text: 'The input has no duplicates here, so each branch is distinct without extra checks.' },
    { name: 'Bit mask', text: 'Each letter can be a bit that decides its case, which gives the same enumeration.' },
  ],
  patterns: [
    { name: 'Branch only on letters', text: 'A digit has one form, so it adds no branch and the count is two to the number of letters.' },
    { name: 'Undo the choice', text: 'Each recursive call changes one position, and the parent restores the character before the next branch.' },
    { name: 'Output size', text: 'The answer grows as two to the power of the letter count, so the output size sets the time.' },
  ],
};

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1513, title: 'Number of Substrings With Only 1s', relation: 'similar_to', pattern: 'run length triangular numbers' },
  { number: 413, title: 'Arithmetic Slices', relation: 'similar_to', pattern: 'run length triangular numbers' },
  { number: 647, title: 'Palindromic Substrings', relation: 'similar_to', pattern: 'run length triangular numbers' },
];

export const template = {
  category: 'Counting',
  pattern: 'Run length triangular numbers',
  templateName: 'run-triangular',
  title: 'Count Substrings with Only One Distinct Letter',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Condition', text: 'Change what counts as a valid run.' },
    { name: 'Counting', text: 'Use the running length trick instead of a formula.' },
  ],
  patterns: [
    { name: 'Group into runs', text: 'Extend the run, close it on change.' },
    { name: 'Add run length per step', text: 'Each new character adds the current run length.' },
  ],
};

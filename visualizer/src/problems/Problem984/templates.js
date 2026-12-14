// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is greedy with a safe choice: always add the letter with the most remaining copies, unless the last two letters are that same letter.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1405, title: 'Longest Happy String', relation: 'variation_of', pattern: 'the same greedy with a limit on repeats for three letters' },
  { number: 767, title: 'Reorganize String', relation: 'similar_to', pattern: 'always place the most frequent letter that is not the previous one' },
  { number: 621, title: 'Task Scheduler', relation: 'similar_to', pattern: 'greedy by the highest remaining count' },
];

export const template = {
  category: 'Greedy',
  pattern: 'Most plentiful safe choice',
  templateName: 'greedy-safe-letter',
  title: 'String without AAA or BBB',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Three letters', text: 'Choose the most plentiful letter that does not break the run limit, with a fallback to the second letter.' },
    { name: 'Longer runs', text: 'Raise the run limit and keep the same tie-break rule.' },
    { name: 'Return length only', text: 'Track the counts without building the string when only feasibility is needed.' },
  ],
  patterns: [
    { name: 'Most copies first', text: 'Using the letter with the most copies keeps the others available for later.' },
    { name: 'Run check', text: 'The last two letters decide whether the most plentiful letter may be used now.' },
    { name: 'Fallback', text: 'When the first choice is blocked, the second letter is always safe.' },
  ],
};

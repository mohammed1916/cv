// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Single pass build',
  templateName: 'approach-single-pass-build',
  title: 'Generate Tag for Video Caption',
  similarProblems: [
    { number: 151, title: 'Reverse Words in a String', relation: 'similar_to', pattern: 'split text on spaces' },
    { number: 58, title: 'Length of Last Word', relation: 'similar_to', pattern: 'walk words' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Strip symbols', text: 'Drop non-letter characters before joining.' },
    { name: 'Other length', text: 'Change the length limit.' },
    { name: 'Title case', text: 'Capitalise every word, including the first, for another format.' },
  ],
  patterns: [],
};

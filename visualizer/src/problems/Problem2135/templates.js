// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template puts the start words in a set, then checks each target by trying every one-letter change against it.
import { python } from './algorithm';

const SIMILAR = [
  { number: 127, title: 'Word Ladder', relation: 'similar_to', pattern: 'one-letter changes between words, from a set' },
  { number: 139, title: 'Word Break', relation: 'similar_to', pattern: 'checks a word against a set of pieces' },
  { number: 140, title: 'Word Break II', relation: 'similar_to', pattern: 'builds words from a dictionary set' },
];

export const template = {
  category: 'Strings and sets',
  pattern: 'Set of starts, check each target',
  templateName: 'set-check-one-change',
  title: 'Count words that can be made from a start word',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Two changes', text: 'Allow two letter changes instead of one.' },
    { name: 'Insert only', text: 'Allow only inserts of a new letter.' },
    { name: 'Sorted letters', text: 'Compare the sorted letters of each word.' },
  ],
  patterns: [
    { name: 'Sorted key', text: 'Sorting a word gives a key that ignores order.' },
    { name: 'Set lookup', text: 'Each target is checked against the set once.' },
    { name: 'One new letter', text: 'A target extends a start word by one letter.' },
  ],
};

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a left-to-right fill of each mark with a letter that differs from its neighbours.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1108, title: 'Defanging an IP Address', relation: 'similar_to', pattern: 'a character by character replacement' },
  { number: 67, title: 'Add Binary', relation: 'similar_to', pattern: 'a pass over characters with a rule' },
  { number: 1417, title: 'Reformat The String', relation: 'similar_to', pattern: 'a pass that alternates character kinds' },
];

export const template = {
  category: 'String',
  pattern: 'Alternating letters',
  templateName: 'alternating-letter-fill',
  title: 'Replace all question marks to avoid consecutive repeating characters',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other letters', text: 'Use a different set of letters for the fill.' },
    { name: 'Lexicographic order', text: 'Choose the smallest letter that fits.' },
    { name: 'Count of fills', text: 'Count the ways to fill the marks.' },
  ],
  patterns: [
    { name: 'Check the neighbours', text: 'A letter is chosen that differs from the letter before and after.' },
    { name: 'Try each candidate', text: 'Three candidate letters are tried in order.' },
    { name: 'One pass', text: 'Each mark is filled once.' },
  ],
};

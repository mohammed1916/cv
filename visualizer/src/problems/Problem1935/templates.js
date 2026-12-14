// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template checks each word against the set of broken letters, counting the words that contain none.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1160, title: 'Find Words That Can Be Formed by Characters', relation: 'similar_to', pattern: 'checks each word against a set of available letters' },
  { number: 884, title: 'Uncommon Words from Two Sentences', relation: 'similar_to', pattern: 'uses sets of words from a sentence' },
  { number: 2284, title: 'Sender With Largest Word Count', relation: 'similar_to', pattern: 'counts words per sentence' },
];

export const template = {
  category: 'Hashing sets',
  pattern: 'Check each word against broken letters',
  templateName: 'word-set-check',
  title: 'Count typable words',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Available letters', text: 'Count the words made only of the available letters.' },
    { name: 'Words only', text: 'Return the words instead of the count.' },
    { name: 'Case', text: 'Lowercase each word before the check.' },
  ],
  patterns: [
    { name: 'Any broken letter blocks', text: 'One broken letter in a word stops that word.' },
    { name: 'Set lookup', text: 'Membership in a set is quick for each letter.' },
    { name: 'One pass', text: 'Each word is checked once.' },
  ],
};

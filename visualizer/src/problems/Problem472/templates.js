// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Word break per word.
import { python } from './algorithm';

const SIMILAR = [
  { number: 139, title: 'Word Break', relation: 'variation_of', pattern: 'the core split check used for each word' },
  { number: 140, title: 'Word Break II', relation: 'similar_to', pattern: 'builds every split instead of a yes or no' },
  { number: 1048, title: 'Longest String Chain', relation: 'similar_to', pattern: 'sorts words by length and builds on shorter ones' },
];

export const template = {
  category: 'Dynamic programming',
  pattern: 'Word break per word',
  templateName: 'word-break-per-word',
  title: 'Concatenated Words',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Need two pieces', text: 'Require at least two pieces, so a word cannot count as its own piece.' },
    { name: 'Trie lookup', text: 'Store the words in a trie to test pieces faster.' },
  ],
  patterns: [
    { name: 'Sort by length', text: 'Shorter words are available first when longer words are tested.' },
    { name: 'Prefix table', text: 'ok[i] is true when the first i letters split into known pieces.' },
  ],
};

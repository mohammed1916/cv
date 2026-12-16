// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { meta } from './meta';
import { python } from './algorithm';

export const template = {
  category: 'Trie',
  pattern: 'Trie keyed by front and back letters',
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 3042, title: 'Count Prefix and Suffix Pairs I', relation: 'variation_of', pattern: 'same count with a simple double loop' },
    { number: 745, title: 'Prefix and Suffix Search', relation: 'similar_to', pattern: 'a trie indexed by prefix and suffix together' },
  ],
  code: python,
  commonChanges: [
    { name: 'Pair key', text: 'Key each trie step by a pair of front and back letters, so one path tests both ends.' },
    { name: 'Only prefix', text: 'A plain trie is enough when only a prefix must match.' },
  ],
  patterns: [
    { name: 'Pairs as edges', text: 'Each trie edge is the pair (letter from the front, letter from the back).' },
    { name: 'Count on the way', text: 'At each word end add the words already stored on the path.' },
  ],
};

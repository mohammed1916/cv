// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Pairwise prefix and suffix check',
  templateName: 'approach-pairwise-prefix-and-suffix-check',
  title: 'Count Prefix and Suffix Pairs I',
  similarProblems: [
    { number: 3045, title: 'Count Prefix and Suffix Pairs II', relation: 'variation_of', pattern: 'same pairs on larger input, solved with a trie' },
    { number: 1408, title: 'String Matching in an Array', relation: 'similar_to', pattern: 'test whether one word sits inside another' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Prefix only', text: 'Drop the suffix test and count pairs that share only a prefix.' },
    { name: 'Big input', text: 'Replace the double loop with a trie of prefix and suffix letter pairs.' },
  ],
  patterns: [
    { name: 'Earlier against later', text: 'Only the shorter earlier word can be both a prefix and a suffix of a later one.' },
    { name: 'Two tests', text: 'A pair counts when startswith and endswith both hold.' },
  ],
};

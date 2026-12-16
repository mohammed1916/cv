// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Graph',
  pattern: 'Compare every window',
  templateName: 'problem3403-main',
  title: 'Find the Lexicographically Largest String From the Box I',
  similarProblems: [
    { number: 3406, title: 'Find the Lexicographically Largest String From the Box II', relation: 'similar_to', pattern: 'same rule with a faster search' },
    { number: 1163, title: 'Last Substring in Lexicographical Order', relation: 'similar_to', pattern: 'largest substring among candidate starts' },
  ],
  code: python,
  commonChanges: [
    { name: 'One friend', text: 'With one friend, the whole word is the only piece, so the answer is the word itself.' },
    { name: 'Piece length', text: 'The longest possible piece has length n - k + 1; only windows of that length matter.' },
    { name: 'Larger input', text: 'A suffix structure or two-pointer search replaces the pairwise compare of windows.' },
  ],
  patterns: [
    { name: 'Compare every window', text: 'Compare the candidate windows of the word and keep the largest.' },
  ],
};

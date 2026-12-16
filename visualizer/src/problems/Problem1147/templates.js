// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 125, title: 'Valid Palindrome', relation: 'similar_to', pattern: 'shortest matching ends' },
  { number: 214, title: 'Shortest Palindrome', relation: 'similar_to', pattern: 'shortest matching ends' },
  { number: 5, title: 'Longest Palindromic Substring', relation: 'similar_to', pattern: 'shortest matching ends' },
];

export const template = {
  category: 'Greedy',
  pattern: 'Shortest matching ends',
  templateName: 'greedy-mirror-chunks',
  title: 'Longest Chunked Palindrome Decomposition',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Chunk match', text: 'Compare whole chunks instead of single characters.' },
    { name: 'Greedy proof', text: 'Taking the shortest match never loses a later split.' },
  ],
  patterns: [
    { name: 'Peel from both ends', text: 'Shrink inward while the outer parts match.' },
    { name: 'Middle remainder', text: 'Count what is left as a final chunk.' },
  ],
};

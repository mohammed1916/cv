// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template is a breadth-first search over states: each level is one move, and a seen set stops repeats.
import { python } from './algorithm';

const SIMILAR = [
  { number: 127, title: 'Word Ladder', relation: 'variation_of', pattern: 'each state is a word, each move changes one letter, and the first time the target appears gives the shortest count' },
  { number: 752, title: 'Open the Lock', relation: 'similar_to', pattern: 'states are lock codes, moves turn one wheel, and a dead-end set is checked like a seen set' },
  { number: 433, title: 'Minimum Genetic Mutation', relation: 'similar_to', pattern: 'a state is a gene string and a move changes one character to one of a few allowed letters' },
];

export const template = {
  category: 'Graph Search',
  pattern: 'BFS over states with a seen set',
  templateName: 'bfs-state-moves',
  title: 'Fewest moves between two states',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different move set', text: 'Change which swaps or edits are allowed; the queue and the seen set stay the same.' },
    { name: 'Pruning rule', text: 'Only expand moves that fix the first remaining mismatch. This cuts branching without changing the answer.' },
    { name: 'Return value', text: 'Return the level count, or the path, by recording the parent of each state.' },
  ],
  patterns: [
    { name: 'Level is the answer', text: 'Breadth-first order visits all states one move away before any two moves away, so the first hit is optimal.' },
    { name: 'Seen before queue', text: 'A state is marked seen when enqueued, which keeps the queue from growing with repeated states.' },
    { name: 'Prune by a fixed rule', text: 'A pruning rule must never discard the only way to a shortest path; checking it is part of the proof.' },
  ],
};

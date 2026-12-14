// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a graph walk with a map from each original node to its copy, so every node is cloned exactly once.
import { python } from './algorithm';

const SIMILAR = [
  { number: 138, title: 'Copy List with Random Pointer', relation: 'similar_to', pattern: 'a map from original node to copy, so shared references are copied once' },
  { number: 127, title: 'Word Ladder', relation: 'similar_to', pattern: 'a breadth-first walk that marks each node the first time it is seen' },
  { number: 490, title: 'The Maze', relation: 'similar_to', pattern: 'a walk over a graph that stops revisiting nodes it has already handled' },
];

export const template = {
  category: 'Graph',
  pattern: 'Visited map during a graph walk',
  templateName: 'graph-clone-map',
  title: 'Clone a graph',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Depth-first version', text: 'Replace the queue with recursion; the map check stays the same.' },
    { name: 'Values as keys', text: 'When nodes carry unique values, key the map by value instead of by object.' },
    { name: 'Directed graphs', text: 'Only the outgoing neighbours are copied, and the same map still prevents repeats.' },
  ],
  patterns: [
    { name: 'Create on first sight', text: 'A node is copied the first time it is seen, so later references reuse the same clone.' },
    { name: 'Link after creating', text: 'Each neighbour is linked to the clone of its original, which exists by then.' },
    { name: 'Queue holds originals', text: 'The queue keeps original nodes, so every node is expanded once.' },
  ],
};

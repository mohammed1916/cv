// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is union-find: each edge merges two roots, and every successful merge removes one component.
import { python } from './algorithm';

const SIMILAR = [
  { number: 547, title: 'Number of Provinces', relation: 'similar_to', pattern: 'same connectivity count, over an adjacency matrix' },
  { number: 684, title: 'Redundant Connection', relation: 'similar_to', pattern: 'union-find finds the edge whose endpoints are already joined' },
  { number: 1319, title: 'Number of Operations to Make Network Connected', relation: 'variation_of', pattern: 'count the components, then the extra edges needed to join them' },
];

export const template = {
  category: 'Graph',
  pattern: 'Union-find component counting',
  templateName: 'union-find-components',
  title: 'Number of connected components',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Traversal instead', text: 'Count components with a DFS or BFS from each unvisited node; the answer is the same, and union-find is preferred when edges arrive one at a time.' },
    { name: 'Union by size', text: 'Attach the smaller tree under the larger one so finds stay short; the component count still falls by one per merge.' },
    { name: 'Isolated nodes', text: 'A node with no edges is its own component, so start the count at n and subtract one for every successful merge.' },
  ],
  patterns: [
    { name: 'Count drops on merge', text: 'Only a union of two different roots changes the count; a repeated edge changes nothing.' },
    { name: 'Roots name components', text: 'Two nodes are connected exactly when their finds return the same root.' },
    { name: 'Path compression', text: 'Pointing visited nodes straight at the root keeps later finds close to constant time.' },
  ],
};

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { meta } from './meta';
import { python } from './algorithm';


export const template = {
  category: 'Breadth-First Search',
  pattern: 'BFS over the zero count',
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 752, title: 'Open the Lock', relation: 'similar_to', pattern: 'breadth-first search over a small state space' },
    { number: 279, title: 'Perfect Squares', relation: 'similar_to', pattern: 'breadth-first search over numeric states' },
    { number: 127, title: 'Word Ladder', relation: 'similar_to', pattern: 'shortest path by number of steps' },
  ],
  code: python,
  commonChanges: [
    { name: 'Different flip size', text: 'Changing k changes how many zeros can turn into ones per move, so recompute the reachable range of counts.' },
    { name: 'Closed form', text: 'Parity and range arguments can replace the search when k and the length are large.' },
  ],
  patterns: [
    { name: 'State is only the count', text: 'Positions do not matter, only how many zeros remain.' },
    { name: 'Edge case', text: 'If no target count is reachable, report -1 after the queue empties.' },
  ],
};

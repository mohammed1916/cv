// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { meta } from './meta';
import { python } from './algorithm';


export const template = {
  category: 'Graph',
  pattern: 'Binary search on the repair cost',
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 1631, title: 'Path With Minimum Effort', relation: 'similar_to', pattern: 'binary search on a threshold, then check with a graph search' },
    { number: 778, title: 'Swim in Rising Water', relation: 'similar_to', pattern: 'minimise the largest edge on a path' },
  ],
  code: python,
  commonChanges: [
    { name: 'Sum instead of max', text: 'If costs add up along the path, switch to Dijkstra and drop the binary search.' },
    { name: 'Path length limit', text: 'Tighten the BFS to stop beyond the allowed number of edges.' },
  ],
  patterns: [
    { name: 'Monotone check', text: 'If a threshold works, every larger threshold works too, so binary search applies.' },
    { name: 'Edge case', text: 'If even the largest threshold fails, return -1.' },
  ],
};

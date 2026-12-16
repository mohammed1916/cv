import { meta } from './meta';
import { python } from './algorithm';

// so the Similar and Compare stages list none.
export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'stop when a value repeats' },
    { number: 543, title: 'Diameter of Binary Tree', relation: 'similar_to', pattern: 'longest path in a tree' },
  ],
  code: python,
  commonChanges: [
    { name: 'Tie rule', text: 'If ties were not broken by node count, keep only the longest length.' },
    { name: 'Rooted path', text: 'If paths must start at the root, run one walk instead of one per node.' },
    { name: 'Larger tree', text: 'Use a single DFS with a last-seen map so each node is visited once.' },
  ],
  patterns: [
    { name: 'Walk from every node', text: 'Start a depth-first walk from every node and never pass through a repeated value.' },
    { name: 'Compare length, then nodes', text: 'A longer path wins; on a tie, the path with fewer nodes wins.' },
  ],
};

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 407, title: 'Trapping Rain Water II', relation: 'similar_to', pattern: 'min heap expands the frontier from the lowest cell' },
  { number: 778, title: 'Swim in Rising Water', relation: 'similar_to', pattern: 'grow a region as the limit rises' },
  { number: 1631, title: 'Path With Minimum Effort', relation: 'similar_to', pattern: 'best-first search over grid cells' },
];

export const template = {
  category: 'Greedy',
  pattern: 'Min heap expansion',
  templateName: 'problem2503-main',
  title: 'Maximum Number of Points From Grid Queries',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Offline sort', text: 'Sort the queries first so the region only grows, instead of rebuilding it per query.' },
    { name: 'Different move rule', text: 'If moves cost something, replace the threshold test with a cost budget.' },
  ],
  patterns: [
    { name: 'Frontier heap', text: 'Pop the smallest bordering cell and open it while it stays below the query.' },
    { name: 'Query order', text: 'Answer queries from smallest to largest so each reuses the opened region.' },
  ],
};

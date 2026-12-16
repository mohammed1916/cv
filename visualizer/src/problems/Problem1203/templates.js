// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 207, title: 'Course Schedule', relation: 'similar_to', pattern: 'two-level topological sort' },
  { number: 210, title: 'Course Schedule II', relation: 'similar_to', pattern: 'two-level topological sort' },
  { number: 269, title: 'Alien Dictionary', relation: 'similar_to', pattern: 'two-level topological sort' },
];

export const template = {
  category: 'Graph',
  pattern: 'Two-level topological sort',
  templateName: 'two-level-topological',
  title: 'Sort Items by Groups Respecting Dependencies',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Levels', text: 'Handle each level with its own graph.' },
    { name: 'Unassigned', text: 'Give each ungrouped item its own group.' },
  ],
  patterns: [
    { name: 'Indegree queue', text: 'Process nodes with no pending dependencies.' },
    { name: 'Cycle check', text: 'Fewer processed than total means a cycle.' },
  ],
};

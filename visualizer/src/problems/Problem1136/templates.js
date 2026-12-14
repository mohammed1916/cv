// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a level-by-level topological sort; the number of levels is the answer.
import { python } from './algorithm';

const SIMILAR = [
  { number: 210, title: 'Course Schedule II', relation: 'similar_to', pattern: 'a topological order of a directed graph' },
  { number: 207, title: 'Course Schedule', relation: 'similar_to', pattern: 'a cycle check on prerequisites' },
  { number: 1462, title: 'Course Schedule IV', relation: 'similar_to', pattern: 'reachability between courses' },
];

export const template = {
  category: 'Graph',
  pattern: 'Topological levels',
  templateName: 'topological-levels',
  title: 'Parallel courses',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Only check cycles', text: 'Return whether the courses can be finished at all.' },
    { name: 'Minimum time per course', text: 'Give each course its own time and take the longest path.' },
    { name: 'Count of levels', text: 'Return the number of rounds used.' },
  ],
  patterns: [
    { name: 'Round by round', text: 'Each round takes the courses with no unfinished prerequisites.' },
    { name: 'Answer is the round count', text: 'The number of rounds is the answer, as each round can take all available courses.' },
    { name: 'Cycle means impossible', text: 'A cycle leaves some courses never available, so the answer is -1.' },
  ],
};

// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template is a bitmask over finished items: a state is the set of items done, and each step adds a capped number of ready items.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1136, title: 'Parallel Courses', relation: 'variation_of', pattern: 'the same prerequisite graph, with no cap on courses per semester' },
  { number: 207, title: 'Course Schedule', relation: 'similar_to', pattern: 'a course is ready when every prerequisite is finished, the same test on a set' },
  { number: 1986, title: 'Minimum Number of Work Sessions to Finish the Tasks', relation: 'similar_to', pattern: 'a bitmask of finished tasks, with subsets chosen per session' },
];

export const template = {
  category: 'Bitmask DP',
  pattern: 'Finished set, extend by a capped batch',
  templateName: 'bitmask-batch-prerequisites',
  title: 'Fewest rounds with a batch cap',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'No cap', text: 'Drop the cap and the batch is every ready item; the state space shrinks to a simple topological pass.' },
    { name: 'Weighted items', text: 'Let each item cost a different amount of time, and sum the costs per round.' },
    { name: 'Return value', text: 'Return the rounds in order, by storing the chosen batch for each state.' },
  ],
  patterns: [
    { name: 'Ready means prerequisites inside', text: 'An item is ready when all its prerequisites are already in the finished mask.' },
    { name: 'More finished never hurts', text: 'Finishing extra ready items cannot delay the rest, so taking the largest allowed batch is safe.' },
    { name: 'Subsets bound the cost', text: 'Enumerating subsets of the ready items is what makes the state count the bottleneck.' },
  ],
};

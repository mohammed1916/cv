// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Floyd-Warshall closure.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Graph',
  pattern: 'Floyd-Warshall closure',
  templateName: 'approach-floyd-warshall-closure',
  title: 'Course Schedule IV',
  similarProblems: [
    { number: 207, title: 'Course Schedule', relation: 'general_pattern', pattern: 'prerequisite graph where reachability matters' },
    { number: 1334, title: 'Find the City With the Smallest Number of Neighbors at a Threshold Distance', relation: 'similar_to', pattern: 'all-pairs table filled by Floyd-Warshall' },
    { number: 399, title: 'Evaluate Division', relation: 'general_pattern', pattern: 'answer queries from relations closed over intermediate nodes' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Weighted edges', text: 'Store a distance instead of a yes or no and take the minimum through each middle node.' },
    { name: 'Many queries, few nodes', text: 'If queries are few, one search per query can beat building the whole table.' },
    { name: 'Bitset closure', text: 'Pack each row into a bitmask so one OR merges all courses reachable through a middle course.' },
  ],
  patterns: [
    { name: 'Middle node outermost', text: 'The loop over the intermediate course must be the outer loop, or some chains are missed.' },
    { name: 'Reflexive entries', text: 'A course is not its own prerequisite unless a cycle forces it, so leave the diagonal empty.' },
    { name: 'Constant-time queries', text: 'After the table is built, each query is a single lookup.' },
  ],
};

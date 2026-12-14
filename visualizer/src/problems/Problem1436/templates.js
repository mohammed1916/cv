// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a set of cities that start a path; the destination is the one that never starts one.
import { python } from './algorithm';

const SIMILAR = [
  { number: 997, title: 'Find the Town Judge', relation: 'similar_to', pattern: 'a count of incoming and outgoing edges' },
  { number: 207, title: 'Course Schedule', relation: 'similar_to', pattern: 'a graph walk over directed edges' },
  { number: 210, title: 'Course Schedule II', relation: 'similar_to', pattern: 'directed edges and their endpoints' },
];

export const template = {
  category: 'Hash table',
  pattern: 'Node with no outgoing edge',
  templateName: 'no-outgoing-node',
  title: 'Destination city',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Find the source', text: 'Find the city with no incoming edge instead.' },
    { name: 'Chain of paths', text: 'Follow the paths to confirm a single end.' },
    { name: 'Edge list', text: 'Use the edge list directly in a set difference.' },
  ],
  patterns: [
    { name: 'Set of starts', text: 'A city with an outgoing edge is recorded.' },
    { name: 'Find the end', text: 'The destination is the city that is never a start.' },
    { name: 'One pass', text: 'Each path is visited once.' },
  ],
};

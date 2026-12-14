// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is Dijkstra with a count of shortest paths per node, adding counts when a tie is found.
import { python } from './algorithm';

const SIMILAR = [
  { number: 743, title: 'Network Delay Time', relation: 'similar_to', pattern: 'shortest path with a priority queue' },
  { number: 787, title: 'Cheapest Flights Within K Stops', relation: 'similar_to', pattern: 'shortest distances with a stop limit' },
  { number: 1334, title: 'Find the City With the Smallest Number of Neighbors at a Threshold Distance', relation: 'similar_to', pattern: 'shortest distances over all pairs' },
];

export const template = {
  category: 'Graph',
  pattern: 'Shortest paths with counts',
  templateName: 'shortest-path-counts',
  title: 'Number of ways to arrive at destination',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other modulus', text: 'Change the modulo for the count.' },
    { name: 'Count paths with limit', text: 'Count paths with at most k edges.' },
    { name: 'Unweighted', text: 'Use a breadth-first walk when every edge is one.' },
  ],
  patterns: [
    { name: 'Dijkstra with counts', text: 'The queue keeps the shortest distance, and a count of ways follows each shortest distance.' },
    { name: 'Equal distance adds', text: 'When a path ties the best distance, its count adds to the total.' },
    { name: 'Modulo', text: 'Counts are kept modulo the required value.' },
  ],
};

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 743, title: 'Network Delay Time', relation: 'similar_to', pattern: 'Dijkstra on a weighted directed graph' },
  { number: 1334, title: 'Find the City With the Smallest Number of Neighbors at a Threshold Distance', relation: 'similar_to', pattern: 'shortest distances between city pairs' },
];

export const template = {
  category: 'Graph',
  pattern: 'Dijkstra per query',
  templateName: 'approach-dijkstra-per-query',
  title: 'Design Graph With Shortest Path Calculator',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Fewer queries', text: 'With few queries, one Dijkstra per query is enough, otherwise precompute all pairs.' },
    { name: 'Undirected graph', text: 'Add each edge in both directions for an undirected graph.' },
  ],
  patterns: [
    { name: 'Adjacency lists', text: 'Add each edge to the source list as it arrives.' },
    { name: 'Run Dijkstra per query', text: 'Each query runs a fresh Dijkstra from the source.' },
  ],
};

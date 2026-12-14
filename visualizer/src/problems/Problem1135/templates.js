// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts the roads by cost, then adds each road that joins two cities not yet connected, using union-find to check.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1584, title: 'Min Cost to Connect All Points', relation: 'similar_to', pattern: 'a spanning tree built by adding the cheapest links that do not form a cycle' },
  { number: 684, title: 'Redundant Connection', relation: 'similar_to', pattern: 'union-find decides whether an edge joins two groups already connected' },
  { number: 1489, title: 'Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree', relation: 'variation_of', pattern: 'the same sorted spanning tree, with checks of which edges are needed' },
];

export const template = {
  category: 'Graphs',
  pattern: 'Kruskal with union-find',
  templateName: 'kruskal-union-find',
  title: 'Connecting cities with minimum cost',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Maximum spanning tree', text: 'Sort by descending cost to get the most expensive tree.' },
    { name: 'Disconnected', text: 'Return -1 when fewer than n minus one roads are added.' },
    { name: 'Prim', text: 'Grow one tree from a city using a priority queue instead of sorting all roads.' },
  ],
  patterns: [
    { name: 'Cheapest safe road', text: 'The cheapest road that joins two separate groups is always part of some minimum tree.' },
    { name: 'Union-find for groups', text: 'Union-find answers whether two cities are already connected in near-constant time.' },
    { name: 'Stop at n minus one', text: 'A tree on n cities has n minus one roads, so the loop can stop there.' },
  ],
};

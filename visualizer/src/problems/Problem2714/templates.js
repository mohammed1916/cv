// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template is a layered shortest path: each node is split into one state per number of free hops already used.
import { python } from './algorithm';

const SIMILAR = [
  { number: 787, title: 'Cheapest Flights Within K Stops', relation: 'variation_of', pattern: 'a bounded number of stops, with the cheapest cost kept per stop count' },
  { number: 1928, title: 'Minimum Cost to Reach Destination in Time', relation: 'similar_to', pattern: 'states that combine a node with a resource used so far' },
  { number: 882, title: 'Reachable Nodes In Subdivided Graph', relation: 'similar_to', pattern: 'a shortest path where a budget of moves is tracked per node' },
];

export const template = {
  category: 'Layered Shortest Paths',
  pattern: 'Node by hops-used layers',
  templateName: 'layered-hop-dijkstra',
  title: 'Cheapest path with free hops',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'More free hops', text: 'Raise the number of layers; the state count grows linearly with k.' },
    { name: 'Paid hops', text: 'Make the hop cost a value instead of zero; the layer transitions change.' },
    { name: 'Return value', text: 'Return the path, by storing the parent of each layered state.' },
  ],
  patterns: [
    { name: 'Layer is a resource', text: 'The number of free hops used is part of the state, so states in different layers are not merged.' },
    { name: 'Free edge moves a layer', text: 'Using a free hop moves to the next layer at the same cost; a paid edge stays in its layer.' },
    { name: 'Best of all layers', text: 'The answer is the minimum cost to the target over every layer, not only the last.' },
  ],
};

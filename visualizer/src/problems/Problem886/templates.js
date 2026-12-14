// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is BFS two-colouring: colour each node, give its neighbours the opposite colour, and report a clash as impossible.
import { python as CODE } from './algorithm';

export const template = {
  category: 'Graph',
  pattern: 'Two-colour a graph with BFS',
  templateName: 'bfs-two-colouring',
  title: 'Possible bipartition',
  similarProblems: [
  { number: 785, title: 'Is Graph Bipartite?', relation: 'variation_of', pattern: 'the same two-colouring test on a given graph' },
  { number: 990, title: 'Satisfiability of Equality Equations', relation: 'similar_to', pattern: 'union-find that forces pairs into the same or different groups' },
  { number: 261, title: 'Graph Valid Tree', relation: 'similar_to', pattern: 'search the graph and check the structure it forms' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Search order', text: 'Switch BFS to DFS; the colouring rule and the clash check stay the same.' },
    { name: 'Disconnected graphs', text: 'Start a new search from each uncoloured node, so every component is coloured.' },
    { name: 'Groups', text: 'Using k colours instead of two turns the test into a graph colouring problem, which is harder.' },
  ],
  patterns: [
    { name: 'Opposite colour for neighbours', text: 'Two people who dislike each other must be in different groups, so each edge demands opposite colours.' },
    { name: 'Clash means impossible', text: 'A single edge joining two nodes of the same colour settles the answer as no.' },
    { name: 'Colour as state', text: 'Store each node\'s group once and check every edge against it.' },
  ],
};

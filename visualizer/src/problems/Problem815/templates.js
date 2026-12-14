// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a breadth-first search over buses: stops map to the buses that serve them, and each bus boarded adds one to the count.
import { python } from './algorithm';

const SIMILAR = [
  { number: 127, title: 'Word Ladder', relation: 'similar_to', pattern: 'a breadth-first search by level, counting each step once' },
  { number: 1926, title: 'Nearest Exit from Entrance in Maze', relation: 'similar_to', pattern: 'a breadth-first search that stops at the first target reached' },
  { number: 743, title: 'Network Delay Time', relation: 'variation_of', pattern: 'the same shortest-cost search over connected stops, with weights instead of counts' },
];

export const template = {
  category: 'Graphs',
  pattern: 'BFS over buses',
  templateName: 'bfs-over-groups',
  title: 'Bus routes',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Weighted transfers', text: 'Add a cost per transfer and switch to Dijkstra; the grouping by shared stops stays.' },
    { name: 'Path, not count', text: 'Store the parent of each bus to return the route taken.' },
    { name: 'Single source and many targets', text: 'Stop at the first target reached, the same as the template does.' },
  ],
  patterns: [
    { name: 'Group by shared stop', text: 'Buses that share a stop are neighbours, so the search works on buses instead of stops.' },
    { name: 'Each bus once', text: 'A bus boarded once never needs boarding again, so it is marked as used.' },
    { name: 'Level by level', text: 'Searching by level means the first time a target appears uses the fewest buses.' },
  ],
};

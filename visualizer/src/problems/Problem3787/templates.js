// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { meta } from './meta';
import { python } from './algorithm';


export const template = {
  category: 'Tree',
  pattern: 'Two breadth-first searches',
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 1245, title: 'Tree Diameter', relation: 'similar_to', pattern: 'find the longest path in a tree' },
    { number: 543, title: 'Diameter of Binary Tree', relation: 'similar_to', pattern: 'longest path through a tree' },
    { number: 310, title: 'Minimum Height Trees', relation: 'similar_to', pattern: 'tree structure from the leaves and extremes' },
  ],
  code: python,
  commonChanges: [
    { name: 'Weighted edges', text: 'Use Dijkstra or a depth-first search with distances when edges have weights.' },
    { name: 'Only the length', text: 'Return the distance instead of the endpoints when only the diameter is wanted.' },
  ],
  patterns: [
    { name: 'Search from anywhere', text: 'The node farthest from any start is one endpoint of a diameter.' },
    { name: 'Edge case', text: 'A tree with one node has the diameter zero with the node as both endpoints.' },
  ],
};

// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template splits a rectangle in half and recurses only into halves that can contain the answer.
import { python } from './algorithm';

const SIMILAR = [
  { number: 427, title: 'Construct Quad Tree', relation: 'similar_to', pattern: 'a square is split into four quadrants and recursion stops on uniform regions' },
  { number: 304, title: 'Range Sum Query 2D - Immutable', relation: 'similar_to', pattern: 'a rectangle question answered from a structure over the whole grid' },
  { number: 74, title: 'Search a 2D Matrix', relation: 'similar_to', pattern: 'the search range halves over the matrix, discarding the part that cannot hold the target' },
];

export const template = {
  category: 'Divide and Conquer',
  pattern: 'Halve the region, recurse where the answer may be',
  templateName: 'halve-region-prune',
  title: 'Count with a region oracle',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different query', text: 'Ask for the count inside the region, not just whether it is empty; the recursion returns a sum instead of a yes or no.' },
    { name: 'Three dimensions', text: 'Split into eight octants; the recursion structure is the same.' },
    { name: 'Return value', text: 'Return the list of ship positions, found at the single-cell leaves.' },
  ],
  patterns: [
    { name: 'Prune with one query', text: 'An empty answer removes a whole region, so the query count depends on the ships, not on the area.' },
    { name: 'Split the longer side', text: 'Halving the longer side keeps the pieces roughly square, which keeps the depth small.' },
    { name: 'Leaves are single cells', text: 'A single cell is answered by one query, and the recursion stops there.' },
  ],
};

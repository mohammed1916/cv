// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template finds the peak with binary search on the slope, then runs an ordinary binary search on each side of the peak.
import { python } from './algorithm';

const SIMILAR = [
  { number: 162, title: 'Find Peak Element', relation: 'similar_to', pattern: 'binary search that moves towards the side that rises' },
  { number: 852, title: 'Peak Index in a Mountain Array', relation: 'variation_of', pattern: 'the same peak search, without the extra index queries' },
  { number: 33, title: 'Search in Rotated Sorted Array', relation: 'similar_to', pattern: 'chooses the half to keep by comparing with the ends' },
];

export const template = {
  category: 'Binary search',
  pattern: 'Peak, then search each side',
  templateName: 'peak-then-two-searches',
  title: 'Find in mountain array',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Descending side', text: 'Search the right side with the comparison reversed, since that side is descending.' },
    { name: 'Query limit', text: 'Count the queries and stop when the limit is reached; the search order is the same.' },
    { name: 'Plateau', text: 'Handle equal neighbours by moving one end, which keeps the search correct.' },
  ],
  patterns: [
    { name: 'Slope decides the half', text: 'Comparing a value with its neighbour tells which side of the peak the target lies on.' },
    { name: 'Two sorted sides', text: 'Each side of the peak is sorted, so an ordinary search works there.' },
    { name: 'Few queries', text: 'Each probe uses a fixed number of index reads, so the query count is logarithmic.' },
  ],
};

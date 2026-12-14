// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps a sorted list of disjoint half-open intervals: adding merges neighbours, removing splits them, and a query checks one interval.
import { python } from './algorithm';

const SIMILAR = [
  { number: 352, title: 'Data Stream as Disjoint Intervals', relation: 'similar_to', pattern: 'keeps a sorted set of disjoint intervals as numbers arrive' },
  { number: 56, title: 'Merge Intervals', relation: 'similar_to', pattern: 'merges overlapping or touching intervals in one sorted pass' },
  { number: 729, title: 'My Calendar I', relation: 'similar_to', pattern: 'checks a new interval against the booked intervals before adding it' },
];

export const template = {
  category: 'Design',
  pattern: 'Disjoint interval list',
  templateName: 'disjoint-interval-list',
  title: 'Range module',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Balanced tree', text: 'Store the intervals in an ordered set for logarithmic search, keeping the same merge and split rules.' },
    { name: 'Closed intervals', text: 'Change the merge test so touching closed intervals are treated differently.' },
    { name: 'Counts', text: 'Store a count with each interval for multiset ranges.' },
  ],
  patterns: [
    { name: 'Keep intervals disjoint', text: 'Merging on add and splitting on remove keeps every stored interval disjoint, so a query needs one check.' },
    { name: 'Half-open ends', text: 'Treating the right end as excluded makes touching intervals easy to merge.' },
    { name: 'Scan by order', text: 'Keeping the list sorted lets each operation stop early.' },
  ],
};

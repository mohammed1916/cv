// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template keeps a map of records by id, plus an ordered pool of ids that were released and can be reused.
import { python } from './algorithm';

const SIMILAR = [
  { number: 355, title: 'Design Twitter', relation: 'similar_to', pattern: 'a map of records by id, with each record holding its own counters' },
  { number: 380, title: 'Insert Delete GetRandom O(1)', relation: 'similar_to', pattern: 'a map from value to position, updated when an item is removed' },
  { number: 146, title: 'LRU Cache', relation: 'similar_to', pattern: 'a keyed store with an ordering structure that decides which entry leaves first' },
];

export const template = {
  category: 'System Design',
  pattern: 'Map by id, ordered pool of free ids',
  templateName: 'id-pool-and-records',
  title: 'Design a record store with reusable ids',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Heap for the pool', text: 'Use a min-heap for the free ids to get the same order with O(log n) updates.' },
    { name: 'More counters', text: 'Add counters to each record; they are updated in the same operation that changes the record.' },
    { name: 'Return value', text: 'Return the sentinel value for missing records instead of raising an error.' },
  ],
  patterns: [
    { name: 'Smallest free id first', text: 'Keeping released ids ordered means the next upload gets the smallest available id.' },
    { name: 'Missing is a value', text: 'Queries on removed or unknown ids return a fixed sentinel, and nothing else changes.' },
    { name: 'Fresh ids come from a counter', text: 'When no released id is waiting, the next id comes from a counter that only grows.' },
  ],
};

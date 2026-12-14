// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a scoreboard: keep each player's score in a map, and rank on demand so that top-k totals come from the highest values.
import { python } from './algorithm';

const SIMILAR = [
  { number: 705, title: 'Design HashSet', relation: 'similar_to', pattern: 'a map of keys to state with constant-time updates' },
  { number: 146, title: 'LRU Cache', relation: 'similar_to', pattern: 'a map plus an ordering for recency' },
  { number: 355, title: 'Design Twitter', relation: 'similar_to', pattern: 'per-user state combined on query' },
];

export const template = {
  category: 'Design',
  pattern: 'Map plus ranked scan',
  templateName: 'map-plus-ranked-scan',
  title: 'Design a leaderboard',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Sorted structure', text: 'Keep a sorted list or heap of scores so each top-k query is faster and each update costs more.' },
    { name: 'Reset', text: 'Setting a player to zero removes the entry, so it no longer counts toward the top.' },
    { name: 'Ties', text: 'Sort by score and then by id when a fixed order is needed.' },
  ],
  patterns: [
    { name: 'Update then query', text: 'Each add or reset changes one score, and a query sums the highest k.' },
    { name: 'Missing player is zero', text: 'A player who has never scored is treated as zero, so the map needs no entry for them.' },
    { name: 'Sum the top k', text: 'The query result is the sum of the k largest scores, from the ranked view.' },
  ],
};

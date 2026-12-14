// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is two maps: pending check ins by customer, and running totals by station pair.
import { python } from './algorithm';

const SIMILAR = [
  { number: 146, title: 'LRU Cache', relation: 'similar_to', pattern: 'a map and a list of recent state' },
  { number: 380, title: 'Insert Delete GetRandom O(1)', relation: 'similar_to', pattern: 'constant-time lookups in a map' },
  { number: 355, title: 'Design Twitter', relation: 'similar_to', pattern: 'a design over user events in order' },
];

export const template = {
  category: 'Design',
  pattern: 'Maps of check in and check out',
  templateName: 'checkin-checkout-maps',
  title: 'Design underground system',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Average per route', text: 'Track the total and the count per route pair.' },
    { name: 'Time window', text: 'Keep only events in a time window.' },
    { name: 'Many stations', text: 'Scale the maps to many stations without changing the methods.' },
  ],
  patterns: [
    { name: 'Pending check in', text: 'A check in waits in a map until the matching check out arrives.' },
    { name: 'Totals per pair', text: 'Each start and end pair keeps a running total and count.' },
    { name: 'Average is total over count', text: 'The answer divides the total by the count.' },
  ],
};

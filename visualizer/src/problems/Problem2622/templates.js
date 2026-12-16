// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 981, title: 'Time Based Key-Value Store', relation: 'similar_to', pattern: 'key-value entries tied to timestamps' },
  { number: 146, title: 'LRU Cache', relation: 'general_pattern', pattern: 'cache with a policy that drops entries' },
];

export const template = {
  category: 'JavaScript',
  pattern: 'Map with expiry timestamps',
  templateName: 'approach-map-with-expiry-timestamps',
  title: 'Cache With Time Limit',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Per key timers', text: 'Instead of storing expiry times, schedule a timer per key to delete it.' },
    { name: 'Refresh on read', text: 'A refreshing cache extends the expiry on every read.' },
  ],
  patterns: [
    { name: 'Expiry on write', text: 'Store the value with the time it expires.' },
    { name: 'Check on read', text: 'get and count see only entries whose expiry has not passed.' },
  ],
};

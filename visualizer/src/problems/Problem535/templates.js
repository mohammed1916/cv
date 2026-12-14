// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a codec with two maps: a counter gives each long URL a short code, and the reverse map decodes it.
import { python } from './algorithm';

const SIMILAR = [
  { number: 706, title: 'Design HashMap', relation: 'similar_to', pattern: 'a hash table design built from keys and stored values' },
  { number: 146, title: 'LRU Cache', relation: 'similar_to', pattern: 'a map kept in step with a second structure that tracks order' },
  { number: 380, title: 'Insert Delete GetRandom O(1)', relation: 'similar_to', pattern: 'two structures that must agree on every insert and delete' },
];

export const template = {
  category: 'Design',
  pattern: 'Two maps for a codec',
  templateName: 'two-map-codec',
  title: 'Encode and decode TinyURL',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Random code', text: 'Pick a random code and retry on collision, instead of a counter.' },
    { name: 'Domain prefix', text: 'Store the short code with a fixed prefix in front of it; the two maps are unchanged.' },
    { name: 'Persistent store', text: 'Write both maps to a database; the encode and decode steps keep the same shape.' },
  ],
  patterns: [
    { name: 'Keep both directions', text: 'Decoding needs the reverse map, so every encode writes to both maps.' },
    { name: 'Reuse on repeat', text: 'A URL seen before returns its existing code, so each URL has one code.' },
    { name: 'Constant lookups', text: 'Hash lookups make each call expected constant time.' },
  ],
};

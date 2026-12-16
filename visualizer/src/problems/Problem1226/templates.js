// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1114, title: 'Print in Order', relation: 'similar_to', pattern: 'ordered resource acquisition' },
  { number: 1115, title: 'Print FooBar Alternately', relation: 'similar_to', pattern: 'ordered resource acquisition' },
  { number: 1116, title: 'Print Zero Even Odd', relation: 'similar_to', pattern: 'ordered resource acquisition' },
];

export const template = {
  category: 'Concurrency',
  pattern: 'Ordered resource acquisition',
  templateName: 'ordered-locks',
  title: 'The Dining Philosophers',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Order', text: 'Use lowest-numbered fork first.' },
    { name: 'Limit', text: 'Allow only n minus one to sit at once.' },
  ],
  patterns: [
    { name: 'Global lock order', text: 'Break circular wait.' },
    { name: 'Release both', text: 'Always release in a finally path.' },
  ],
};

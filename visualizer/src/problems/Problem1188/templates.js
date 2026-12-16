// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 1114, title: 'Print in Order', relation: 'similar_to', pattern: 'condition-guarded queue' },
  { number: 1115, title: 'Print FooBar Alternately', relation: 'similar_to', pattern: 'condition-guarded queue' },
  { number: 1117, title: 'Building H2O', relation: 'similar_to', pattern: 'condition-guarded queue' },
];

export const template = {
  category: 'Concurrency',
  pattern: 'Condition-guarded queue',
  templateName: 'blocking-queue',
  title: 'Design Bounded Blocking Queue',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Signals', text: 'Use two conditions, not full and not empty.' },
    { name: 'Lock', text: 'Guard size changes with one lock.' },
  ],
  patterns: [
    { name: 'Wait in a loop', text: 'Recheck the condition after waking.' },
    { name: 'Notify on change', text: 'Wake waiting calls when the size changes.' },
  ],
};

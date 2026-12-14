// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses two locks that hand control back and forth, so the two threads take turns in a fixed order.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1114, title: 'Print in Order', relation: 'similar_to', pattern: 'orders threads with a handoff between them' },
  { number: 1116, title: 'Print Zero Even Odd', relation: 'similar_to', pattern: 'takes turns between threads with signals' },
  { number: 1117, title: 'Building H2O', relation: 'similar_to', pattern: 'lets threads proceed only when a condition from the other threads is met' },
];

export const template = {
  category: 'Concurrency',
  pattern: 'Alternating locks',
  templateName: 'alternating-handoff-locks',
  title: 'Print FooBar alternately',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Three threads', text: 'Chain the handoffs through a third lock so the three threads take turns in order.' },
    { name: 'Other words', text: 'Change the printed values; the handoff stays the same.' },
    { name: 'Semaphores', text: 'Use one semaphore per thread instead of locks; the handoff is the same.' },
  ],
  patterns: [
    { name: 'Each waits for the other', text: 'A thread waits until its partner has released its lock, which fixes the order.' },
    { name: 'Start state', text: 'One lock starts held so the first thread can run first.' },
    { name: 'Fixed count', text: 'Each thread runs the loop n times, so the output length is fixed.' },
  ],
};

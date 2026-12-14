// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template gives each thread a turn in a fixed order with a shared counter, so each thread waits until the counter reaches its value.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1114, title: 'Print in Order', relation: 'similar_to', pattern: 'orders threads with a shared counter or handoff' },
  { number: 1115, title: 'Print FooBar Alternately', relation: 'similar_to', pattern: 'alternates two threads by handing a turn to the next' },
  { number: 1116, title: 'Print Zero Even Odd', relation: 'similar_to', pattern: 'takes turns between several threads' },
];

export const template = {
  category: 'Concurrency',
  pattern: 'Shared turn counter',
  templateName: 'shared-turn-counter',
  title: 'Fizz buzz multithreaded',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other rules', text: 'Change which numbers each thread prints; the turn order is the same.' },
    { name: 'Thread count', text: 'Add or remove threads by changing the number of turns each one takes.' },
    { name: 'Condition variable', text: 'Wait on a condition variable for the turn instead of spinning.' },
  ],
  patterns: [
    { name: 'Turn decides who runs', text: 'Each thread runs only when the shared counter matches its own turn.' },
    { name: 'Advance after printing', text: 'The counter moves on after each number, so the next thread can proceed.' },
    { name: 'Output order is fixed', text: 'Because turns are fixed, the output is in order regardless of scheduling.' },
  ],
};

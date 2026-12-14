// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template is a chain of signals: each thread waits for the one before it, prints, and then releases the next.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1115, title: 'Print FooBar Alternately', relation: 'similar_to', pattern: 'two threads hand a turn back and forth with a pair of events' },
  { number: 1116, title: 'Print Zero Even Odd', relation: 'similar_to', pattern: 'three threads take turns on a shared counter, each released by a signal' },
  { number: 1117, title: 'Building H2O', relation: 'variation_of', pattern: 'threads wait for a required count of each kind before any one of them may print' },
];

export const template = {
  category: 'Concurrency',
  pattern: 'Chain of signals',
  templateName: 'signal-chain-order',
  title: 'Run steps in a fixed order across threads',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'More stages', text: 'Add one event per extra stage, each set by the stage before it.' },
    { name: 'Repeated rounds', text: 'Use a counter or a cycle of events so the chain repeats; the waits stay in the same places.' },
    { name: 'Return value', text: 'Return the joined output or a log of events; the signal chain does not change.' },
  ],
  patterns: [
    { name: 'Wait before print', text: 'Each method waits on the event for its predecessor before doing any work.' },
    { name: 'Set after print', text: 'The event is set only after the word is printed, so the next method never runs early.' },
    { name: 'Arrival order is free', text: 'Calls can arrive in any order, so correctness must come from the waits, not from timing.' },
  ],
};

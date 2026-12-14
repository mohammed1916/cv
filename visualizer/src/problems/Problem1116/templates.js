// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a shared turn value: each thread waits for its turn, runs, and hands the turn to the next thread.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1114, title: 'Print in Order', relation: 'similar_to', pattern: 'threads that wait for a turn before they run' },
  { number: 1115, title: 'Print FooBar Alternately', relation: 'similar_to', pattern: 'two threads that alternate with a shared flag' },
  { number: 1117, title: 'Building H2O', relation: 'similar_to', pattern: 'threads that release each other in a fixed pattern' },
];

export const template = {
  category: 'Concurrency',
  pattern: 'Shared turn variable with a lock',
  templateName: 'turn-based-threads',
  title: 'Print zero even odd',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Three threads', text: 'Add a third thread with its own turn value.' },
    { name: 'Semaphores', text: 'Replace the condition with semaphores for each thread.' },
    { name: 'Print count', text: 'Change the number of printed values.' },
  ],
  patterns: [
    { name: 'Shared turn', text: 'One variable says whose turn it is.' },
    { name: 'Wait then signal', text: 'A thread waits until its turn, prints, and passes the turn on.' },
    { name: 'Pattern of turns', text: 'The zero thread alternates with the even and odd threads.' },
  ],
};

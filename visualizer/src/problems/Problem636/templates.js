// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a stack of running calls where each log charges the elapsed time to the call on top.
import { python } from './algorithm';

const SIMILAR = [
  { number: 621, title: 'Task Scheduler', relation: 'similar_to', pattern: 'time tracked across tasks with a gap rule' },
  { number: 682, title: 'Baseball Game', relation: 'similar_to', pattern: 'a stack of recent events that each change the running total' },
  { number: 1047, title: 'Remove All Adjacent Duplicates In String', relation: 'similar_to', pattern: 'a stack that pops when a match ends' },
];

export const template = {
  category: 'Stack',
  pattern: 'Stack of running calls',
  templateName: 'call-stack-timing',
  title: 'Exclusive time of functions',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Inclusive times', text: 'Count the end time as part of the call when the question asks for it.' },
    { name: 'Nested calls', text: 'Subtract the time of inner calls from the outer call to get exclusive time.' },
    { name: 'Threads', text: 'Keep one stack per thread when logs overlap.' },
  ],
  patterns: [
    { name: 'Start pushes, end pops', text: 'A start log pushes a call, and an end log pops it and records its time.' },
    { name: 'Charge the gap', text: 'The time since the last event belongs to the call on top of the stack.' },
    { name: 'Plus one for ends', text: 'An end time is counted inclusively, so the gap adds one.' },
  ],
};

// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template stores the context once, and returns a callable that uses it as this with the bound arguments first.
import { python } from './algorithm';

const SIMILAR = [
  { number: 2703, title: 'Return Length of Arguments Passed', relation: 'similar_to', pattern: 'a function receives its arguments through a rest parameter' },
  { number: 2665, title: 'Counter II', relation: 'similar_to', pattern: 'a returned object whose methods keep their state in a closure' },
];

export const template = {
  category: 'Function Utilities',
  pattern: 'Capture the context, return a wrapper',
  templateName: 'capture-context-wrapper',
  title: 'Bind a method to a context',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Partial application', text: 'Bind leading arguments as well as the context; the wrapper joins them with the call arguments.' },
    { name: 'Constructor call', text: 'Handle a call with new by changing the wrapper, which the plain bind does not need.' },
    { name: 'Return value', text: 'Return the wrapped result unchanged, so the caller sees the original return value.' },
  ],
  patterns: [
    { name: 'Context stored once', text: 'The context is captured when bind is called, so later calls do not need it.' },
    { name: 'Bound arguments first', text: 'Arguments given to bind come before the arguments of each call.' },
    { name: 'Wrapper is a new function', text: 'The result is a new function, so the original is not changed.' },
  ],
};

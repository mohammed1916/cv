// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Run lengths at run endpoints.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Run lengths at run endpoints',
  templateName: 'approach-run-lengths-at-each-step',
  title: 'Find Latest Group of Size M',
  similarProblems: [
    { number: 128, title: 'Longest Consecutive Sequence', relation: 'general_pattern', pattern: 'track runs of adjacent values' },
    { number: 352, title: 'Data Stream as Disjoint Intervals', relation: 'general_pattern', pattern: 'merge neighbouring intervals as values arrive' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Longest run instead', text: 'Track the largest run so far and report the last step when it first reaches the target.' },
    { name: 'Exact length m', text: 'Keep a count of runs by length so a run of exactly m can be found at each step.' },
    { name: 'Union-find version', text: 'Merge neighbours with union-find and track set sizes.' },
  ],
  patterns: [
    { name: 'Length at the ends', text: 'Store a run length at both endpoints, so merging is a constant-time update.' },
    { name: 'Merge on flip', text: 'Turning on a bit joins the run to its left and the run to its right.' },
    { name: 'Remember the last good step', text: 'Record the step number whenever a run of the target length exists.' },
  ],
};

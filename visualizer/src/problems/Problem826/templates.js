// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sort-and-sweep: sort both lists, then move one pointer forward and keep a running best.
import { python as CODE } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Sort both lists, then sweep with a running best',
  templateName: 'sort-and-sweep-running-best',
  title: 'Most profit assigning work',
  similarProblems: [
  { number: 455, title: 'Assign Cookies', relation: 'similar_to', pattern: 'sort both lists, then match each item to the first one it satisfies' },
  { number: 870, title: 'Advantage Shuffle', relation: 'similar_to', pattern: 'sort and pair each value with the smallest value that beats it' },
  { number: 881, title: 'Boats to Save People', relation: 'similar_to', pattern: 'sort, then use two pointers to pack the largest item with the smallest that fits' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Job condition', text: 'Change which job a worker may take (for example, equal difficulty only) and only the pointer comparison changes.' },
    { name: 'Reuse rule', text: 'If each job can be taken once, the sweep must also mark jobs as used, which changes the pointer logic.' },
    { name: 'Objective', text: 'Replace the running maximum with a count or a minimum, and the same sorted sweep still applies.' },
  ],
  patterns: [
    { name: 'Sort to make the reachable set grow', text: 'After sorting, each step only adds options, so one pointer and a running maximum replace a nested loop.' },
    { name: 'Carry the best seen so far', text: 'Keep the best value among the options already unlocked instead of rescanning them for each worker.' },
    { name: 'Two sorted sequences, one pointer', text: 'Advance the pointer over the sorted sequence while the condition holds, and record the result for the current item.' },
  ],
};

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template adds, for each attack, the time until the next attack or the full duration, whichever is shorter.
import { python } from './algorithm';

const SIMILAR = [
  { number: 56, title: 'Merge Intervals', relation: 'similar_to', pattern: 'walks sorted time spans and compares each with the end of the previous one' },
  { number: 986, title: 'Interval List Intersections', relation: 'similar_to', pattern: 'two sorted lists of spans walked together, comparing their ends' },
  { number: 435, title: 'Non-overlapping Intervals', relation: 'similar_to', pattern: 'compares each span with the one before it on a sorted timeline' },
];

export const template = {
  category: 'Intervals',
  pattern: 'Sum the capped gaps',
  templateName: 'sum-capped-gaps',
  title: 'Teemo attacking',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Merged spans', text: 'Add the length of each merged span instead of the capped gap; the answer is the same total.' },
    { name: 'Overlap counted once', text: 'Replace the duration with a different effect length and keep the same capped sum.' },
    { name: 'Unsorted attacks', text: 'Sort the attack times first; the gap sum is unchanged.' },
  ],
  patterns: [
    { name: 'Each attack counts its own time', text: 'An attack contributes until the next attack or its full duration, whichever is shorter.' },
    { name: 'Gaps, not seconds', text: 'Adding gaps is cheaper than marking every second and gives the same total.' },
    { name: 'One pass', text: 'Each adjacent pair of attacks is compared once.' },
  ],
};

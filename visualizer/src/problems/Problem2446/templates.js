// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template converts times to minutes and checks that each event starts no later than the other one ends.

const SIMILAR = [
  { number: 1851, title: 'Minimum Interval to Include Each Query', relation: 'similar_to', pattern: 'interval overlap decided by endpoints' },
  { number: 56, title: 'Merge Intervals', relation: 'similar_to', pattern: 'two intervals overlap when one starts before the other ends' },
];

const CODE = `function haveConflict(event1, event2) {
  const toMinutes = t => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5))
  const [start1, end1] = event1.map(toMinutes)
  const [start2, end2] = event2.map(toMinutes)
  return start1 <= end2 && start2 <= end1
}`;

export const template = {
  category: 'Greedy',
  pattern: 'Overlap of two closed intervals',
  templateName: 'closed-interval-overlap',
  title: 'Determine if two events have conflict',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Touching events', text: 'Events that share one endpoint conflict, because the comparisons include equality.' },
    { name: 'Time format', text: 'Times are converted to minutes first, so the comparisons are plain integers.' },
    { name: 'Single minute', text: 'An event that starts and ends at the same minute still overlaps a matching start.' },
  ],
  patterns: [
    { name: 'Convert then compare', text: 'Clock times become integers before any comparison.' },
    { name: 'Two overlap checks', text: 'Overlap needs each start to be no later than the other end.' },
    { name: 'Constant time', text: 'Two comparisons decide the answer.' },
  ],
};

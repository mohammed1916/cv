// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template computes each task's duration from consecutive leave times, then keeps the longest, with the smaller id on ties.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'one pass that tracks the best candidate so far' },
  { number: 1846, title: 'Maximum Element After Decreasing and Rearranging', relation: 'similar_to', pattern: 'a single scan over sorted or ordered values' },
];

const CODE = `function hardestWorker(n, logs) {
  let bestDuration = -1
  let bestId = n
  let previous = 0
  for (const [id, leave] of logs) {
    const duration = leave - previous
    if (duration > bestDuration || (duration === bestDuration && id < bestId)) {
      bestDuration = duration
      bestId = id
    }
    previous = leave
  }
  return bestId
}`;

export const template = {
  category: 'Array',
  pattern: 'Differences between consecutive times',
  templateName: 'consecutive-difference-best',
  title: 'The employee that worked on the longest task',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'First task', text: 'The first duration is measured from time zero.' },
    { name: 'Ties', text: 'Equal durations go to the smaller employee id.' },
    { name: 'Single log', text: 'With one log, that employee is the answer.' },
  ],
  patterns: [
    { name: 'Gap between events', text: 'Each task length is the gap between consecutive leave times.' },
    { name: 'Best so far', text: 'The best duration and id are updated in one pass.' },
    { name: 'Tie rule', text: 'The smaller id wins equal durations.' },
  ],
};

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts intervals by start and reuses the earliest-ending group that is free, opening a new group only when none is.

const SIMILAR = [
  { number: 435, title: 'Non-overlapping Intervals', relation: 'similar_to', pattern: 'sort intervals and track the end of each chain' },
  { number: 253, title: 'Meeting Rooms II', relation: 'variation_of', pattern: 'minimum number of rooms from interval starts and ends' },
];

const CODE = `function minGroups(intervals) {
  const sorted = intervals.map(([l, r]) => [l, r]).sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const ends = []
  for (const [left, right] of sorted) {
    let placed = false
    for (let g = 0; g < ends.length; g++) {
      if (ends[g] < left) {
        ends[g] = right
        placed = true
        break
      }
    }
    if (!placed) ends.push(right)
  }
  return ends.length
}`;

export const template = {
  category: 'Greedy',
  pattern: 'Sorted intervals into reusable groups',
  templateName: 'sorted-intervals-groups',
  title: 'Divide intervals into minimum number of groups',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Touching ends', text: 'A group takes an interval only when its last end is strictly before the new start.' },
    { name: 'Sort order', text: 'Ties in start are ordered by end so the shortest interval comes first.' },
    { name: 'Group count', text: 'The answer is the number of groups opened.' },
  ],
  patterns: [
    { name: 'Sort by start', text: 'Processing intervals in start order lets each group be checked by its last end.' },
    { name: 'Reuse a free group', text: 'A group is reused whenever its last end is before the new start.' },
    { name: 'Open only when needed', text: 'A new group is created only when no existing group fits.' },
  ],
};

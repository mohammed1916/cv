// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy cover: from the covered prefix, pick the clip that starts inside it and reaches furthest, then repeat.
import { python } from './algorithm';

const SIMILAR = [
  { number: 45, title: 'Jump Game II', relation: 'similar_to', pattern: 'from the reach so far, pick the farthest next jump' },
  { number: 55, title: 'Jump Game', relation: 'similar_to', pattern: 'track the farthest index reachable' },
  { number: 435, title: 'Non-overlapping Intervals', relation: 'similar_to', pattern: 'sort intervals and keep the ones that end earliest' },
];

export const template = {
  category: 'Greedy',
  pattern: 'Extend the covered prefix',
  templateName: 'extend-covered-prefix',
  title: 'Video stitching',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Sort first', text: 'Sort clips by start, then scan once with a pointer into the sorted list.' },
    { name: 'Dynamic programming', text: 'Compute the fewest clips for each time, which is slower but works without the greedy argument.' },
    { name: 'No cover', text: 'Return -1 when the furthest reach stops increasing before the target.' },
  ],
  patterns: [
    { name: 'Best next clip', text: 'Among clips that start inside the covered prefix, the one that ends furthest is never worse.' },
    { name: 'Covered prefix grows', text: 'Each chosen clip extends the prefix, and the count of clips is the answer.' },
    { name: 'Stop at the target', text: 'Stop as soon as the covered prefix reaches the end time.' },
  ],
};

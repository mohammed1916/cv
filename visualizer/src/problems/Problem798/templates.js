// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the difference array over rotations: each element is good for one cyclic range of k, so a prefix sum scores every k in one pass.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1094, title: 'Car Pooling', relation: 'similar_to', pattern: 'add a value over a range with a difference array, then take prefix sums to read the total at each point' },
  { number: 370, title: 'Range Addition', relation: 'similar_to', pattern: 'record +v at the start of a range and -v just after its end, then sweep once' },
  { number: 1109, title: 'Corporate Flight Bookings', relation: 'similar_to', pattern: 'a batch of range updates resolved by one difference array and one prefix sum' },
];

export const template = {
  category: 'Array',
  pattern: 'Difference array over a cyclic range',
  templateName: 'difference-array-rotations',
  title: 'Smallest rotation with highest score',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Range endpoints', text: 'An element that scores for a cyclic interval of k is added at its start and removed one past its end, with wrap-around handled by splitting the interval.' },
    { name: 'Best tie-break', text: 'Only a strictly higher score replaces the best, so the first, smallest k is kept.' },
    { name: 'Empty difference slot', text: 'The difference array has n + 1 slots so the removal point at index n is always in range.' },
  ],
  patterns: [
    { name: 'Mark, then sweep', text: 'Write the change at the boundaries and read the running total once, instead of rebuilding the array for each rotation.' },
    { name: 'Cyclic interval', text: 'The set of good rotations for one value is a contiguous cyclic range, so two boundary writes are enough.' },
    { name: 'Prefix sum for scores', text: 'The score at each k is the running sum of the difference array up to k.' },
  ],
};

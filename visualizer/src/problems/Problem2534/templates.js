// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template is a second-by-second simulation: at each time, a queue rule picks the one person who may use the shared resource.
import { python } from './algorithm';

const SIMILAR = [
  { number: 2073, title: 'Time Needed to Buy Tickets', relation: 'similar_to', pattern: 'a queue is served one unit per tick, and each person waits for their own turn' },
  { number: 1700, title: 'Number of Students Unable to Eat Lunch', relation: 'similar_to', pattern: 'a queue where the front item is served or rotated depending on a match' },
  { number: 1823, title: 'Find the Winner of the Circular Game', relation: 'variation_of', pattern: 'a circular queue stepped one position at a time until one remains' },
];

export const template = {
  category: 'Simulation and Queues',
  pattern: 'Step each second, serve one eligible item',
  templateName: 'tick-serve-queue',
  title: 'Crossing times through one door',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different priority', text: 'Change which direction goes first on a tie; the per-second loop stays.' },
    { name: 'Longer service', text: 'Hold the door for several seconds per person; the state needs a busy counter.' },
    { name: 'Return value', text: 'Return the order of crossings instead of the times.' },
  ],
  patterns: [
    { name: 'One served per tick', text: 'The resource serves one item per second, so each tick makes exactly one decision.' },
    { name: 'Tie rule is explicit', text: 'When both sides wait, the last direction used decides, which makes the output deterministic.' },
    { name: 'Earliest index within a side', text: 'Within one direction, the earliest arrival in the input order goes first.' },
  ],
};

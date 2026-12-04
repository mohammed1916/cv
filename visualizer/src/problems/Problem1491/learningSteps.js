// Pure data for the guided story of 1491. No JSX here, so node --test can import it directly.
import { buildTrace } from './algorithm.js'

// Fixed inputs for the requirement scenes. Each one shows a single rule the solver applies.
export const EDGE_CASES = {
  'edge-three-left': {
    salary: [2500, 6100, 4700], answer: 4700,
    narration: 'With three salaries, removing one lowest and one highest leaves exactly one value. The divisor is then one, so the answer is that middle salary. Example: 2500, 6100 and 4700 leave 4700, so the answer is 4700.',
  },
  'edge-all-equal': {
    salary: [6000, 6000, 6000, 6000], answer: 6000,
    narration: 'When every salary is the same, the lowest and the highest are the same value, and removing them does not change the average. The answer is that shared value. Example: four salaries of 6000 give an answer of 6000.',
  },
  'edge-repeated-minimum': {
    salary: [3000, 3000, 8000, 5000], answer: 4000,
    narration: 'When the lowest salary appears twice, only one copy is removed and the other copy stays in the average. Example: one 3000 and the 8000 are removed, which leaves 3000 and 5000. The answer is 4000.',
  },
  'edge-repeated-maximum': {
    salary: [1000, 9000, 9000, 4000], answer: 6500,
    narration: 'When the highest salary appears twice, one copy is removed and the other copy stays. Example: one 1000 and one 9000 are removed, which leaves 9000 and 4000. The answer is 6500.',
  },
  'edge-extremes-at-ends': {
    salary: [1000, 4000, 6000, 1000000], answer: 5000,
    narration: 'When the lowest and highest salaries sit at the two ends of the list, the removal happens at the edges and the middle values are untouched. Example: 1000 and 1000000 are removed, which leaves 4000 and 6000. The answer is 5000.',
  },
  'edge-extremes-in-middle': {
    salary: [5000, 1000000, 2000, 1000, 3000, 4000], answer: 3500,
    narration: 'The lowest and highest salaries can sit anywhere in the list, so the solver finds them by value rather than by position. Example: 1000 and 1000000 sit in the middle of the input, and removing them leaves 5000, 2000, 3000 and 4000. The answer is 3500.',
  },
  'edge-value-limits': {
    salary: [1000, 1000000, 1000, 1000000], answer: 500500,
    narration: 'Both limit values can appear more than once, and the rule still removes only one copy of each. Example: one 1000 and one 1000000 are removed, which leaves 1000 and 1000000. The answer is 500500.',
  },
  'edge-largest-list': {
    salary: Array.from({ length: 100 }, (_, i) => 1000 + 100 * i), answer: 5950,
    narration: 'A list of one hundred salaries leaves ninety-eight values after the two removals, so the divisor is the largest that the input allows. The trace still makes one scan and one division. Example: the values run from 1000 to 10900 in steps of 100, and the answer is 5950.',
  },
}

// Text-only scenes. Each narration is two to four full sentences.
export const TEXT_SCENES = {
  'input-output': 'You receive a list of salaries, each a whole number from 1000 to 1000000, with between three and one hundred entries. The output is one average of the values that remain after removing one lowest and one highest salary. That average can have a fractional part.',
  'expected-answer': 'The answer is the sum of the remaining values divided by how many remain. Removing two values from a list of n leaves n minus two values. Every example in this lesson follows that count.',
  'one-of-each': 'Only one lowest and one highest value leave the list, even when those values repeat. Every other copy stays in the average. Each edge scene below checks this rule with a different shape of input.',
  'intuition-one-pass': 'Finding the lowest and highest salary requires looking at every value once. The total also needs every value once. Collecting the extremes in the same scan that builds the total is therefore free of extra passes.',
  'intuition-subtract': 'The total already includes every salary, so the extremes are still inside it. Subtracting one lowest and one highest from that total leaves the sum of the middle values. No new list has to be built.',
  'intuition-divide': 'The divisor is the number of salaries minus two, because exactly two values were removed. Dividing the leftover sum by that count gives the mean of the middle values. A list of three has a divisor of one.',
  'approach-sort': 'Brute force: sort the salaries, drop the first and last entries, and average the rest. Sorting costs O(n log n) time and a sorted copy needs O(n) extra space. It is simple and correct, but the sort does more work than the question needs.',
  'approach-two-scans': 'Find the lowest and highest values in one scan, then sum the values in a second scan while skipping one copy of each extreme. The time is O(n) and the extra space is O(1). It is correct, but it reads the list twice and the skipping logic is easy to get wrong.',
  'approach-filter-all': 'A tempting shortcut removes every copy of the lowest and highest values with a filter. It takes O(n) time and O(n) space for the new list. It is wrong whenever an extreme repeats, because the extra copies disappear too.',
  'chosen-one-pass': 'The method keeps a running total, lowest and highest in one scan, then subtracts one lowest and one highest and divides by the count minus two. It takes O(n) time and O(1) extra space. It handles repeated extremes because it removes only one of each value.',
}

// Implementation scenes: each one draws its beats from the trace frames of one phase.
export const OPERATION_PHASE = {
  'start-extremes': 'start',
  'scan-salaries': 'scan',
  'remove-and-average': 'done',
}

const OPERATION_NOTE = {
  start: 'Both trackers begin at the first value, so they never hold an empty placeholder.',
  scan: 'This salary joins the total, and the trackers move only when it is a new lowest or highest.',
  done: 'Subtracting one lowest and one highest leaves the middle values, and dividing by the count that remains gives the answer.',
}

export function getLearningSteps({ scene, run }) {
  if (EDGE_CASES[scene.id]) return [{ title: scene.title, narration: EDGE_CASES[scene.id].narration }];
  if (TEXT_SCENES[scene.id]) return [{ title: scene.title, narration: TEXT_SCENES[scene.id] }];
  const phase = OPERATION_PHASE[scene.id];
  if (!phase || !run) return [];
  return run.frames.filter(frame => frame.phase === phase).map(step => ({
    title: scene.title,
    narration: `${step.message} ${OPERATION_NOTE[phase]}`,
    step,
  }));
}

// Scene-level helper: the index of the lowest value and of one copy of the highest value that are removed.
export function removedIndices(salary) {
  const low = Math.min(...salary), high = Math.max(...salary);
  const lowAt = salary.indexOf(low);
  return [lowAt, salary.findIndex((value, i) => value === high && i !== lowAt)];
}

export function edgeTrace(sceneId) {
  return buildTrace({ salary: EDGE_CASES[sceneId].salary });
}

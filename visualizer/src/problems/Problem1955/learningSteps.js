// Guided-story beats for Problem 1955. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Six authored inputs, one per requirement scene that needs a worked example. Not copied from any statement.
export const edgeExamples = {
  missingMiddle: [0, 0, 2, 2],
  missingFirst: [1, 1, 2],
  reverseOrder: [2, 1, 0],
  minimal: [0, 1, 2],
  longRuns: [0, 0, 1, 1, 1, 2, 2],
  interleaved: [0, 1, 0, 1, 2, 2],
}

// Each requirement scene: its sentences, and the example it shows (if any).
const EDGE = {
  'edge-missing-middle': { example: 'missingMiddle', text: 'The values have zeros and twos but no ones. A stage-one value must sit between a zero and a two, so nothing can be chosen.' },
  'edge-missing-first': { example: 'missingFirst', text: 'The values have ones and twos but no zeros. Every subsequence has to start with a zero, so none exists.' },
  'edge-reverse-order': { example: 'reverseOrder', text: 'The stages appear in the wrong order: a two, then a one, then a zero. A subsequence keeps the original order, so the stages cannot run zero, one, two.' },
  'edge-minimal-triple': { example: 'minimal', text: 'A single zero, a single one and a single two, in that order, form exactly one special subsequence.' },
  'edge-long-runs': { example: 'longRuns', text: 'Each run of equal values gives independent choices. Two zeros, three ones and two twos give 3 times 7 times 3 choices, each a different subsequence.' },
  'edge-interleaved': { example: 'interleaved', text: 'Ones and zeros can alternate before the twos arrive. Each later one can extend every earlier zero, so the counters keep adding up.' },
  'edge-single-value': { text: 'A single value fills only one stage. A complete subsequence needs all three stages, so the answer is 0.' },
  'edge-rejected-input': { text: 'The parser accepts 1 to 12 values, each 0, 1 or 2. An empty array or any other value is rejected before a trace is built.' },
}

// Stage rules used when narrating a scan frame: how the value at this index changes its counter.
const RULE = {
  0: 'A zero can start a new subsequence or join none of the existing ones, so zero becomes 2 times zero plus 1.',
  1: 'A one can extend any subsequence that ends at a zero, or join one that already ends at a one, so one becomes 2 times one plus zero.',
  2: 'A two can extend any subsequence that ends at a one, or join one that already ends at a two, so two becomes 2 times two plus one.',
}

function scanNarration(step) {
  return [
    `Read value ${step.x} at index ${step.i}.`,
    RULE[step.x],
    `Counts are now zero ${step.zero}, one ${step.one} and two ${step.two}.`,
  ].join(' ');
}

// Beats for one scene. Implementation scenes draw one beat per trace frame of the matching phase.
export function getLearningSteps({ scene, run }) {
  if (scene.id === 'scan' || scene.id === 'done') {
    if (!run) return [];
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => ({
        title: scene.id === 'scan' ? `Read value ${step.x}` : scene.title,
        narration: scene.id === 'scan' ? scanNarration(step) : `All ${run.input.nums.length} values have been read. The answer is ${step.two}, the number of special subsequences ending at stage two.`,
        step,
      }));
  }
  const edge = EDGE[scene.id];
  if (edge) {
    const sentences = [edge.text];
    if (edge.example) sentences.push(`For this example the answer is ${buildTrace({ nums: edgeExamples[edge.example] }).result}.`);
    return [{ title: scene.title, narration: sentences.join(' ') }];
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }];
}

const TEXT = {
  'input-output': 'The input is a JSON array of 1 to 12 values, each 0, 1 or 2. The output is the number of special subsequences, modulo 1000000007. A special subsequence is a subsequence of zeros, then ones, then twos, with each block nonempty.',
  'expected-answer': 'The answer counts every special subsequence, not just the longest one. Taking the values in their original order is what makes a subsequence valid.',
  'stage-counters': 'Three counters track subsequences that end in each stage. A zero-ending counter, a one-ending counter and a two-ending counter together describe every partial answer seen so far.',
  'extend-or-start': 'For each value, a subsequence can either skip it or use it. Using a one, for example, extends every subsequence that currently ends at a zero.',
  'count-not-list': 'The solver never lists subsequences. It only keeps how many there are for each ending stage, so the work grows with the length of the input and not with the number of subsequences.',
  'brute-subsets': 'One approach checks every subset of positions and keeps those that read zero, then one, then two. That is correct but takes about 2 to the power n steps.',
  'dp-by-position': 'A table indexed by position and stage stores the count so far. It is correct and clear, but it spends memory on a row for every position.',
  'three-counters': 'Keeping only the three current counters gives the same answer in one pass with constant extra space. Each value updates exactly one counter.',
  'chosen-strategy': 'Scan once, and for each value update the counter for its stage using the counter of the stage before it. The answer is the final two-ending counter.',
}

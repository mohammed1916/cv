// Narration for the guided story. Every beat is drawn from the same trace the walkthrough uses.

// Edge inputs used by the requirement scenes. Each also appears in the examples list in algorithm.js.
export const EDGE_INPUTS = {
  'edge-already-divisible': '{"nums":[4,5,7],"p":4}',
  'edge-whole-only': '{"nums":[1,2],"p":5}',
  'edge-one-element': '{"nums":[3,1,4,2],"p":6}',
}

const PHASE_OF_SCENE = {
  'impl-start': 'start',
  'impl-scan': 'scan',
  'impl-candidate': 'candidate',
  'impl-skip': 'skip',
  'impl-done': 'done',
}

const PHASE_EXPLANATION = {
  start: 'The first step finds the remainder the removed run must have.',
  scan: 'Each position updates the prefix remainder and checks whether a matching earlier prefix exists.',
  candidate: 'A matching earlier prefix gives a removal shorter than any found so far, so the best length updates.',
  skip: 'A matching earlier prefix exists, but its removal is not shorter than the best found so far.',
  done: 'The final answer is the best length, or -1 when only the whole array would work.',
}

function sentences(...parts) {
  return parts.filter(Boolean).join(' ');
}

function remainderOf(run) {
  const { nums, p } = run.input;
  return nums.reduce((a, b) => a + b, 0) % p;
}

function beat(scene, narration, step) {
  return { title: scene.title, narration, step };
}

function implementationBeats(scene, run) {
  const phase = PHASE_OF_SCENE[scene.id];
  const frames = run.frames.filter(frame => frame.phase === phase);
  if (!frames.length) {
    return [beat(scene, sentences(
      'No frame of this kind appears for the current input.',
      'The other stages show the steps that did run.'))];
  }
  return frames.map(step => {
    const snap = step.snapshot ?? {};
    const detail = snap.prefix !== undefined
      ? `At this position the prefix remainder is ${snap.prefix}, the needed remainder is ${snap.need}, and the best length is ${snap.best}.`
      : `The total remainder is ${run.frames[0].snapshot.total} and the best length starts at ${snap.best}.`;
    return beat(scene, sentences(PHASE_EXPLANATION[phase], step.message, detail), step);
  });
}

const TEXT = {
  'input-output': run => sentences(
    'The input is a list nums and an integer p.',
    `This run has ${run.input.nums.length} values and p = ${run.input.p}.`,
    'The output is the length of the shortest removed run that leaves a sum divisible by p, or -1 if none exists.'),
  'expected-answer': run => run.result === -1
    ? sentences('No proper removed run works for this input.', 'The answer is -1.')
    : sentences(`For this input the shortest removed run has length ${run.result}.`, 'Only the length is returned, not the positions.'),
  'req-contiguous': () => sentences(
    'The removed part must be one unbroken run of positions.',
    'Values on either side of the run stay in place and are added together.'),
  'req-remaining-divisible': run => sentences(
    `After removal the remaining values must sum to a multiple of ${run.input.p}.`,
    `The removed run must therefore have remainder ${remainderOf(run)} when divided by ${run.input.p}.`),
  'req-shortest': () => sentences(
    'Several runs may work, and the answer is the length of the shortest one.',
    'A longer valid run never replaces a shorter valid run.'),
  'req-proper': () => sentences(
    'The whole array cannot be the removed run, because then nothing would be left to measure.',
    'So when only the whole array would work, the answer is -1.'),
  'req-limits': () => sentences(
    'This visualization accepts 1 to 20 values from 1 to 1000, and p from 1 to 1000.',
    'These are teaching limits for the trace, not the limits of the original problem.'),
  'edge-already-divisible': () => sentences(
    'If the total is already divisible by p, removing nothing works, so the answer is 0.',
    'The first step checks this and returns before any scan begins.'),
  'edge-whole-only': () => sentences(
    'Sometimes every proper removed run leaves a remainder, so only removing the whole array would work.',
    'In that case the answer is -1, as in the example [1, 2] with p = 5.'),
  'edge-one-element': () => sentences(
    'A single value can be the whole removed run.',
    'In the example [3, 1, 4, 2] with p = 6, removing the 4 leaves a sum of 6, so the answer is 1.'),
  'intuition-prefix': () => sentences(
    'Walk the array with a running prefix sum, and keep only its remainder when divided by p.',
    'The removed run between two prefixes has remainder equal to the difference of their remainders.'),
  'intuition-need': run => sentences(
    'For each end position, the needed earlier remainder is the current prefix minus the total remainder, taken mod p.',
    `In this run the total remainder is ${remainderOf(run)}, so each position needs one specific earlier value.`),
  'intuition-latest': () => sentences(
    'If several earlier prefixes share the needed remainder, the latest one gives the shortest removed run.',
    'So the map stores the latest index for every remainder.'),
  'alt-brute-force': () => sentences(
    'Try every contiguous run, subtract it from the total, and check divisibility.',
    'This is O(n^2) or worse, which is fine for 20 values but too slow for large inputs.'),
  'alt-sliding-window': () => sentences(
    'A sliding window works when the running sum only grows, because shrinking the window then has a clear rule.',
    'Remainders wrap around modulo p, so no simple monotone rule decides when to shrink the window.'),
  'alt-first-index': () => sentences(
    'Keeping the first index for each remainder still finds a valid removal.',
    'But it often finds a longer one, because the earliest prefix starts the run as far left as possible.'),
  'chosen-prefix-map': () => sentences(
    'A map of prefix remainders is a single pass over the array, which is O(n) time.',
    'It keeps the latest index for each remainder, so it always finds the shortest removed run.'),
};

// Returns one or more beats for a scene. Walkthrough scenes come from the trace and are not asked for here.
export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  if (PHASE_OF_SCENE[scene.id]) return implementationBeats(scene, run);
  const write = TEXT[scene.id];
  if (!write) return [beat(scene, scene.title, null)];
  return [beat(scene, write(run), null)];
}

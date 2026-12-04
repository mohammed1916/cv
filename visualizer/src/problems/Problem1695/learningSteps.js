// Pure narration for the guided story. No JSX here: every beat is computed from the trace frames or the edge runs below.
import { buildTrace, parseInput } from './algorithm.js'

// Authored edge inputs for the requirements stage. None is taken from a problem statement.
export const edgeExamples = [
  { id: 'edge-all-unique', label: 'All values unique', input: '[5,9,2,7]' },
  { id: 'edge-all-equal', label: 'All values equal', input: '[4,4,4,4]' },
  { id: 'edge-one-value', label: 'One value', input: '[9]' },
]

const edgeRuns = Object.fromEntries(edgeExamples.map(edge => [edge.id, buildTrace(parseInput(edge.input))]));

// Edge scenes always show their own input; every other scene uses the run the learner is viewing.
export function sceneRun(scene, run) {
  return edgeRuns[scene?.id] ?? run;
}

const PHASE_OF_SCENE = {
  'impl-start': 'start',
  'impl-shrink': 'shrink',
  'impl-extend': 'extend',
  'impl-record': 'record',
  'impl-done': 'done',
};

const TEXT = {
  'problem-input-output': run => `You receive an array of positive integers, here ${run.input.length} values long. You choose one contiguous block whose values are all different, and its score is the sum of that block. The answer is the largest score any such block reaches.`,
  'problem-goal': run => `The block you choose must be one run of neighbouring positions with no value appearing twice. Only the block's sum counts, so the goal is the biggest sum among all valid blocks. For this input the best score is ${run.result}.`,
  'req-distinct-window': () => 'Inside a valid block every value appears exactly once. A window that holds a repeated value is not a candidate, so the solver never adds its sum to the best. Each candidate must pass this check before it can win.',
  'req-contiguous': () => 'The block is one unbroken run of positions, so you cannot skip a value and keep the one after it. That is why the window has a left end and a right end, and both only move in one direction. A gap would be a different, non-contiguous choice.',
  'req-sum-score': () => 'The score adds the values in the block, not the number of values. Two 9s would score 18, but they repeat, so that block is not allowed. Large values raise the score, and the block length only matters through the values it holds.',
  'req-positive-values': () => 'Every value is at least 1, so adding a value to a valid block never lowers its sum. That means the longest valid block ending at a position is also the best one ending there. The solver therefore only needs one candidate per right end.',
  'req-repeat-shrinks': () => 'When the incoming value is already in the window, the window must lose its left end until the old copy is gone. Only then can the new copy join the window. The left end never moves back, so the whole scan stays linear.',
  'edge-all-unique': run => `Every value in this input differs from the others, so no repeat ever forces the left end to move. The whole array is one valid block. Its score ${run.result} is the answer.`,
  'edge-all-equal': run => `All values here are 4, so any block of two or more positions repeats a value. The window can only ever hold one value. The answer is therefore the largest single value, ${run.result}.`,
  'edge-one-value': run => `With one value, the only possible block is that value itself. Nothing repeats, so the block is valid. The answer is ${run.result}.`,
  'intuition-window': () => 'Keep a window of positions from l to r whose values are all distinct. Move r to the right to add the next value when it is new to the window. The window grows for as long as it stays valid.',
  'intuition-left-jump': () => 'When the value at r is already inside the window, move l to the right and remove values until the old copy leaves. Then the new value can join. Each removal is permanent, so the left end never has to back up.',
  'intuition-record-best': () => 'After each addition the window is valid, so its running sum is a candidate score. Compare that sum with the best so far and keep the larger one. Once r reaches the end, the best value is the answer across all valid windows.',
  'alt-brute-force': () => 'Try every start position, extend to the right until a repeat appears, and record each sum. This is correct and easy to read. It can check on the order of n squared pairs, which is too slow for long arrays.',
  'alt-last-index': () => 'Store the last position where each value appeared. When a value repeats, jump the left end past its previous position in one step. This is also linear, but it needs a map and prefix sums to read each window sum.',
  'alt-set-window': () => 'Keep a set of the window values and a running sum. Removing from the left and adding on the right both update the sum by one value at a time. This is linear and needs only the set, two ends and one sum.',
  'select-set-window': () => 'The set window is the approach this lesson follows. It is linear, needs only a set, two ends and a sum, and matches the steps on the page. The last-index version gives the same answers with more bookkeeping.',
};

const IMPLEMENTATION_FALLBACK = 'For this input no repeat forces a shrink, so this step never runs. The left end stays where it is, and the lesson moves on to the next recorded step.';

function frameNarration(frame, run) {
  const { l, r, snapshot } = frame;
  if (frame.phase === 'start') {
    return `The window starts empty with l at 0 and the sum at ${snapshot.sum}. The best so far is also ${snapshot.best}. The first valid block will raise it.`;
  }
  if (frame.phase === 'shrink') {
    const incoming = run.input[r];
    const dropped = run.input[l - 1];
    return `Position ${r} holds ${incoming}, and that value is already in the window, so the window cannot grow yet. Drop the left value ${dropped} and subtract it from the sum. The window is now [${l}, ${r}] with sum ${snapshot.sum}.`;
  }
  if (frame.phase === 'extend') {
    return `Position ${r} holds ${run.input[r]}, which is new to the window, so it joins. The window is [${l}, ${r}] and its sum is ${snapshot.sum}. Because the window is valid, this sum is a candidate.`;
  }
  if (frame.phase === 'record') {
    return `The valid window [${l}, ${r}] has sum ${snapshot.sum}. Comparing it with the earlier best leaves ${snapshot.best} as the best so far. The next position will extend or shift this window.`;
  }
  return `Position ${r} was the last one, so every valid window has been considered. The best recorded score is ${snapshot.best}. That number is the answer.`;
}

function implementationBeats(scene, run) {
  const phase = PHASE_OF_SCENE[scene.id];
  const frames = (run.frames ?? []).filter(frame => frame.phase === phase);
  if (!frames.length) return [{ title: scene.title, narration: IMPLEMENTATION_FALLBACK }];
  return frames.map(frame => ({ title: scene.title, narration: frameNarration(frame, run), step: frame }));
}

// One scene yields one or more beats. Implementation scenes yield one beat per matching trace frame.
export function getLearningSteps({ scene, run }) {
  if (!scene) return [];
  if (PHASE_OF_SCENE[scene.id]) return implementationBeats(scene, run ?? edgeRuns['edge-one-value']);
  const shown = sceneRun(scene, run);
  const write = TEXT[scene.id];
  if (!write || !shown) return [{ title: scene.title, narration: scene.title }];
  return [{ title: scene.title, narration: write(shown) }];
}

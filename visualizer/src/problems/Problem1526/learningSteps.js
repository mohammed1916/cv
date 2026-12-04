// Pure narration for the guided story. No JSX here: every beat is derived from the same trace the walkthrough uses.
import { buildTrace } from './algorithm.js'

// Edge example inputs, one per requirement edge scene. Each is authored for this guide.
export const EDGE_EXAMPLES = {
  'zero-target': [0, 0, 0, 0],
  plateau: [2, 2, 2, 2, 2],
  'strict-descent': [6, 5, 4, 3],
  'single-bar': [9],
  'valley-refill': [5, 0, 5],
}

// Implementation scenes map one-to-one onto the trace phases.
export const IMPLEMENTATION_PHASES = {
  'impl-start': 'start',
  'impl-raise': 'raise',
  'impl-level': 'level',
  'impl-done': 'done',
}

const PHASE_NOTE = {
  start: 'Nothing has been counted yet, so the total and the previous height both start at 0.',
  raise: 'The rise is measured against the previous height, and the layers counted here begin at this index.',
  level: 'Adding nothing keeps the total unchanged, and this height becomes the previous height for the next comparison.',
  done: 'Every rise has been added exactly once, so the total is the answer.',
}

const list = heights => `[${heights.join(',')}]`
const answerOf = heights => buildTrace(heights).result

const EDGE_TEXT = {
  'zero-target': h => `Edge case: every target value is 0, so the array already matches the zero start. No layer is ever lifted for ${list(h)}. The answer is ${answerOf(h)}.`,
  plateau: h => `Edge case: a plateau is a run of equal heights. The first ${h[0]} needs ${h[0]} new layers from the zero start, and each later ${h[0]} is level with the one before it. For ${list(h)} the answer is ${answerOf(h)}.`,
  'strict-descent': h => `Edge case: the heights only fall. The first height is a rise from 0 and pays once. Each drop lets the earlier layers stop sooner, so for ${list(h)} the answer is ${answerOf(h)}.`,
  'single-bar': h => `Edge case: one position has no neighbour, so its whole height is a rise from 0. It needs one layer per unit of height. For ${list(h)} the answer is ${answerOf(h)}.`,
  'valley-refill': h => `Edge case: the middle 0 ends every layer, so the final 5 starts again from nothing. That second rise costs 5 more, not 0. For ${list(h)} the answer is ${answerOf(h)}.`,
}

const TEXT = {
  'input-output': run => `The input is one height per position, each from 0 to 50. The output is the fewest operations, where each operation adds 1 to every value in one contiguous subarray, that build the array from all zeros. For ${list(run.input)} the answer is ${run.result}.`,
  'build-from-zeros': run => `Picture the target starting as a flat line of zeros. Each operation lifts one stretch of neighbours by 1, so a tall position must be lifted many times. Lifts that cover neighbours at once are what keep the count small for ${list(run.input)}.`,
  'target-from-zero': () => 'The starting array is all zeros, and every operation adds 1 across a chosen contiguous subarray. The target must be matched exactly, so no position can be lifted above its target height. A target value of 0 means that position is never lifted.',
  'layer-per-operation': () => 'Each operation can be pictured as one layer laid across a stretch of the array. Stacking layers builds the height at each position. The question is how few layers reach every target height.',
  'rise-costs': () => 'When a height is above the one before it, the extra height cannot come from the left, because the left was lower. Those extra layers must start at this index. So a rise of r costs r new operations here.',
  'drop-is-free': () => 'When a height falls or stays the same, the layers already placed can simply stop earlier. Falling therefore costs no new operations. Only rises add to the count.',
  'zero-target': run => EDGE_TEXT['zero-target'](EDGE_EXAMPLES['zero-target']),
  plateau: run => EDGE_TEXT.plateau(EDGE_EXAMPLES.plateau),
  'strict-descent': run => EDGE_TEXT['strict-descent'](EDGE_EXAMPLES['strict-descent']),
  'single-bar': run => EDGE_TEXT['single-bar'](EDGE_EXAMPLES['single-bar']),
  'valley-refill': run => EDGE_TEXT['valley-refill'](EDGE_EXAMPLES['valley-refill']),
  'rise-as-layers': () => 'Imagine each operation as a flat board laid across some neighbours. A tall bar is a column of many boards stacked at that position. The boards that must begin at an index are exactly the rise there.',
  'previous-is-enough': () => 'To price an index we only need the height just before it. Everything further left is already reflected in that previous value. One variable, the previous height, carries all the history we need.',
  'total-grows-on-rises': () => 'The running total grows only when a height is above its predecessor. Each step asks one question: how far above the previous value is this height? A zero or negative answer adds nothing.',
  'exhaustive-search': () => 'One approach tries sequences of subarray operations from the zero array and keeps the shortest one that reaches the target. It is correct, but the number of states grows very fast. Only tiny targets are practical that way.',
  'count-runs-per-level': () => 'For each height level h, count the maximal runs of positions whose height is at least h. Summing those counts over all levels gives the same answer, because each run starts at a rise. It is correct, but it costs time proportional to the tallest height times the length.',
  'difference-array': () => 'Store the change between each position and its neighbour, using 0 before the start. Adding up only the positive changes gives the answer. This is the same rule as the chosen method, written as a difference array.',
  'chosen-sum-of-rises': () => 'Sum the positive changes between neighbours, starting from a previous height of 0. It takes one pass, uses constant extra space, and gives the same totals as the exhaustive check. That is why it is the method the visual follows.',
}

// Returns beats for one scene. Each beat: { title, narration, step? }. Implementation beats carry their trace frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  const phase = IMPLEMENTATION_PHASES[scene.id];
  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase);
    if (!frames.length) return [{ title: scene.title, narration: 'This phase does not occur for the current input, so the trace skips it. The other phases still apply.' }];
    return frames.map(step => ({ title: scene.title, narration: `${step.message} ${PHASE_NOTE[phase]}`, step }));
  }
  const write = TEXT[scene.id];
  return [{ title: scene.title, narration: write ? write(run) : scene.title }];
}

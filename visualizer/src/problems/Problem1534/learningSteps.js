import { phases } from './algorithm.js'

// Authored edge inputs. Each key is also the id of a requirement scene in storyGuide.json.
export const EDGE_INPUTS = [
  { id: 'no-triple-fits', label: 'No triple fits', input: { arr: [9, 1, 6], a: 3, b: 3, c: 3 } },
  { id: 'equal-values', label: 'Equal values, zero limits', input: { arr: [5, 5, 5], a: 0, b: 0, c: 0 } },
  { id: 'every-triple-fits', label: 'Every triple fits', input: { arr: [2, 3, 4, 5], a: 3, b: 3, c: 3 } },
  { id: 'exact-limit-boundary', label: 'Gaps exactly on the limits', input: { arr: [0, 2, 4], a: 2, b: 2, c: 4 } },
  { id: 'one-limit-breaks', label: 'Only one limit breaks', input: { arr: [1, 2, 3], a: 1, b: 1, c: 1 } },
  { id: 'ordered-indices', label: 'Repeated values, indices in order', input: { arr: [3, 0, 3, 0], a: 3, b: 0, c: 3 } },
]

// Scenes that narrate from the trace of the run they are given.
const IMPLEMENTATION = { start: 'start', test: 'test', count: 'count', done: 'done' }

const EMPTY_PHASE = 'No triple in this input breaks a limit. This scene has no frames to step through, so the walkthrough moves on to the count.'

// Fixed narration for the non-trace scenes. Each entry is 2 to 4 sentences.
const NARRATION = {
  'input-output': 'The input is one array of values and three limits a, b and c. A triple is three indices i < j < k, and it is good when the gaps |arr[i] - arr[j]|, |arr[j] - arr[k]| and |arr[i] - arr[k]| are at most a, b and c. The answer is how many triples are good.',
  'expected-order': 'There is no order to produce here, only a count. Each good triple adds one to the total, and a triple that breaks any limit adds nothing. The final output is that total.',
  'input-shape': 'Every triple uses three different positions, always read left to right. This visualizer accepts 3 to 12 values, so there is always at least one triple to test. Each limit is a whole number from 0 to 20.',
  'equal-values': 'Two equal values have a gap of 0, so they pass any limit of 0 or more. With all values 5 and all limits 0, the only triple has three zero gaps. So the answer is 1.',
  'no-triple-fits': 'Here every triple breaks at least one limit, so the count stays at zero. Take the values 9 and 1: their gap is 8, which is over the limit of 3. One failed check is enough to reject the whole triple.',
  'every-triple-fits': 'All four values sit within a span of 3, and every limit is 3. So all four index triples pass, and the count is 4. A limit only matters when some gap is larger than it.',
  'exact-limit-boundary': 'The limits are inclusive, so a gap equal to its limit still passes. Here the gaps are 2, 2 and 4 against limits 2, 2 and 4. All three sit exactly on the boundary, so the triple is counted.',
  'one-limit-breaks': 'Passing two limits is not enough. For the values 1, 2 and 3 the first two gaps are 1 and 1, but the outer gap is 2 against a limit of 1. That single failure rejects the triple, so the count is 0.',
  'ordered-indices': 'A triple is counted once, using its indices in increasing order i < j < k. The loops start each j after i and each k after j, so no triple is missed or repeated. The values here repeat, which is why the same value can appear at several positions.',
  'absolute-gap': 'The limits compare absolute differences, so the order of two values inside a gap does not matter. The gap between 3 and 0 is 3, and so is the gap between 0 and 3. That is why the sign of each difference can be ignored.',
  'pair-first': 'Good or bad is a property of a whole triple, so you must test three positions together. If the gap between i and j already breaks its limit, no third index can rescue that pair. Checking pairs early is a useful shortcut, but it is not needed at this size.',
  'fixed-triple': 'Fix three positions and compare their three gaps to the three limits. A triple needs all three checks to pass, and a single failure settles it. The question is always about one triple at a time.',
  'nested-loops': 'Three nested loops pick i, then j after i, then k after j. Each index triple appears exactly once, so nothing is missed or repeated. The loops simply list the triples you would otherwise write out by hand.',
  'triple-loop': 'The triple loop tests every index triple with three checks each. For n values that is about n cubed over six triples, which is fine for a small n. This is the method the visualizer runs.',
  'bitmask-enumeration': 'A bitmask can list every subset of indices and keep only the subsets of size three. It gives the same count as the loops but does more work on subsets of the wrong size. It is useful as a cross-check, not as the main method.',
  'value-sorting': 'Sorting the values would make close pairs easier to spot. But sorting moves values away from their original positions. The problem counts index triples, so the original positions matter and sorting would change the answer.',
  'chosen-strategy': 'The solution keeps the triple loop, because n is small and each triple can be judged on its own. It checks the three gaps for each i < j < k and adds one for each good triple. The visualizer shows each of those checks in order.',
}

const EDGE_SCENE = Object.fromEntries(EDGE_INPUTS.map(edge => [edge.id, edge]))

export function getLearningSteps({ scene, run }) {
  if (!scene) return [];
  const phase = IMPLEMENTATION[scene.id];
  if (phase) {
    if (!run) return [];
    const frames = (run.frames ?? []).filter(frame => frame.phase === phase);
    if (!frames.length) return [{ title: scene.title, narration: EMPTY_PHASE }];
    const description = phases.find(p => p.id === phase)?.description ?? '';
    return frames.map(step => ({ title: scene.title, narration: `${description} ${step.message}`.trim(), step }));
  }
  const edge = EDGE_SCENE[scene.id];
  return [{ title: scene.title, narration: NARRATION[scene.id] ?? '', ...(edge ? { edge: edge.input } : {}) }];
}

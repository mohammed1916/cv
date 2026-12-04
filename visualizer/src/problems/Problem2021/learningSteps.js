// Scene-to-trace mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. None is copied from a problem statement.
export const edgeExamples = {
  single: [[3, 2]],
  zeroRange: [[0, 0], [4, 0], [4, 0]],
  tiePeaks: [[0, 1], [5, 1]],
  negativeMix: [[-4, 1], [-2, 1], [-1, 0]],
  stacked: [[2, 1], [2, 1], [2, 1]],
  touching: [[0, 1], [2, 1]],
}

// Brightness at one integer position: how many inclusive ranges cover it.
export function brightnessAt(lights, x) {
  return lights.filter(([p, r]) => x >= p - r && x <= p + r).length
}

// Smallest and largest integer position any lamp can light.
export function windowOf(lights) {
  return {
    lo: Math.min(...lights.map(([p, r]) => p - r)),
    hi: Math.max(...lights.map(([p, r]) => p + r)),
  }
}

// Trace phase that each implementation scene draws from.
const PHASE_OF = {
  'build-events': 'start',
  'sweep-brightness': 'sweep',
  'new-brightest': 'best',
  'return-answer': 'done',
}

const TEXT = {
  'input-output': 'The input is a JSON list of lamps, each written as [position, range]. The output is one integer, the leftmost street position where the most lamps are lit. Each lamp lights every integer from position minus range to position plus range.',
  'expected-answer': 'For the lamps shown, the answer is the leftmost position with the highest brightness. The implementation scenes reach this same value by sweeping the event positions in order.',
  'lamp-rule': 'Both ends of a lamp’s range are lit, so each range is inclusive. A range of zero still lights the lamp’s own position. Overlapping lamps add their brightness at every shared point.',
  'change-points': 'Brightness can only change where a lamp starts or stops lighting. Between two neighbouring event positions, every point has the same number of lit lamps. Checking only the event positions is therefore enough.',
  'running-total': 'Each lamp adds one at its left edge and removes one just after its right edge. Adding these changes in order gives the brightness that holds until the next event. The running total is the only state the sweep needs.',
  'leftmost-tie': 'The answer must be the smallest position with the largest brightness. Visiting positions from left to right and replacing the answer only on a strict increase keeps the leftmost tie. A later equal value never overrides it.',
  'every-integer-scan': 'Check every integer from the leftmost lit point to the rightmost, counting the lamps that cover each one. This is simple and correct. Its work grows with the width of the street, not just the number of lamps.',
  'per-lamp-scan': 'Count each lamp’s range against every other lamp to find each position’s brightness. This repeats the same overlap work many times. The endpoint events already record the same information in one list.',
  'endpoint-sweep': 'Record only where brightness changes, at each start and just after each end, then sweep those events in order. The work depends on the number of events, not on the width of the street.',
  'chosen-strategy': 'Use endpoint events with a left-to-right sweep. Each event is handled once, and only a strictly higher brightness replaces the answer, so the leftmost brightest position is returned.',
  'edge-single-lamp': 'One lamp on its own sets the brightest level. The answer is its leftmost lit position, which is its position minus its range.',
  'edge-zero-range': 'A range of zero lights only the lamp’s own position. Two lamps with zero range at the same spot add together, so that position is the brightest.',
  'edge-equal-peaks': 'Two separated peaks with the same brightness tie. The smaller position is the answer, so the sweep must keep the first peak it finds.',
  'edge-right-endpoint': 'The right end of a range stays lit. A lamp at 3 with range 2 lights position 5, and its removal event sits just after that end, at 6.',
  'edge-negative-positions': 'Negative positions are ordinary integers. Sorting the event positions works across zero, so the sweep order still holds for negative lamps.',
  'edge-stacked-lamps': 'Identical lamps stack on the same range, so the brightness equals how many share the spot. The leftmost lit point of that range is the answer.',
  'edge-touching-lamps': 'Two lamps whose ranges share one integer both light that integer. The shared point is brighter than either lamp alone, so it wins.',
  'edge-empty-input': 'The problem needs at least one lamp. The input check rejects an empty list before any step runs, so there is no brightness to compare.',
}

const IMPLEMENTATION = {
  'build-events': 'Each lamp adds +1 at its left edge and -1 just after its right edge. Summing these changes tells us how brightness shifts at each event.',
  'sweep-brightness': 'Walk the event positions from left to right and add each change to a running brightness. That value holds until the next event.',
  'new-brightest': 'A strictly higher brightness replaces the answer with this event position. An equal value keeps the earlier, leftmost position.',
  'return-answer': 'After the last event, the stored answer is the leftmost brightest position. Return it.',
}

const FALLBACK = 'This step has no matching trace frame for the current lamps, so there is nothing to draw here.'

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_OF[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${IMPLEMENTATION[scene.id]} ${step.message}`, step }))
    return [{ title: scene.title, narration: FALLBACK }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

// Pure narration for the guided story. No JSX here, so the node tests can import it directly.

// Authored example inputs for the requirement scenes. None is taken from a problem statement.
export const edgeExamples = {
  single: [[6, 4]],
  allTie: [[4, 9], [6, 4], [12, 4]],
  lateReset: [[4, 9], [4, 6], [6, 4], [7, 12]],
  squares: [[5, 5], [8, 8], [8, 8]],
  orientation: [[3, 10], [10, 3], [2, 9]],
  bounds: [[1000, 1], [1, 1000], [999, 1000]],
}

// Narration for each scene. A beat is two to four sentences, specific to the mechanics.
const TEXT = {
  'problem-goal': 'A rectangle can be cut into squares, and the biggest square it holds has a side equal to its shorter edge. Across all rectangles, find the largest square side that any of them reaches. Then count how many rectangles reach that side.',
  'problem-input': 'The input is a list of [width, height] pairs, one per rectangle. The answer is one number: how many rectangles share the largest square side. The list is only read, never changed.',
  'req-one-rectangle': 'A single rectangle is its own winner. Its shorter side is the largest side, so the count is 1. The same tracking rules still apply, even with only one entry.',
  'req-all-tie': 'When every rectangle gives the same shorter side, all of them tie for the best. The count must end at the number of rectangles, not 1. Each equal side adds one to the count.',
  'req-late-reset': 'A bigger side can appear near the end of the list. When it does, every earlier winner stops counting, so the count restarts at 1. Earlier ties are discarded, not added to the new count.',
  'req-square-input': 'For a square, width and height are equal, so its shorter side is the full side. Squares follow the same rule as any other rectangle. No special case is needed.',
  'req-orientation': 'Writing [3, 10] or [10, 3] gives the same square side, because only the shorter edge is used. The order of the two numbers must not change the answer. Both orientations count the same way.',
  'req-early-best-kept': 'A large side found early stays the best until a larger one appears. Smaller sides that come later are ignored and leave the count alone. Only sides equal to the best add to the count.',
  'req-max-bounds': 'Sides can reach 1000, and the rule is identical at the top of the range. A side of 1000 is just a number to compare. The tracker keeps two values no matter how large the sides are.',
  'req-duplicate-rectangles': 'Two identical rectangles are two entries, so both count when they tie. The answer counts rectangles, not distinct shapes. Duplicates must never be merged.',
  'intuition-shorter-side': 'A rectangle that is 5 wide and 9 tall fits a 5 by 5 square with room left over. The longer side cannot be used whole. So the shorter side alone sets the largest square that fits.',
  'intuition-best-so-far': 'The answer does not need the full list of sides. Keep only the best side seen so far and how many rectangles have matched it. Each new rectangle is compared with that single best value.',
  'intuition-ties': 'A rectangle whose side equals the best is another valid winner, so the count goes up by one. A rectangle whose side is larger makes the old count invalid, so the count restarts. A smaller side changes nothing.',
  'alt-two-passes': 'The first pass finds the largest shorter side across all rectangles. The second pass counts how many rectangles have that side. This is correct and easy to read, but it walks the list twice.',
  'alt-sort-sides': 'Compute every shorter side, then sort the sides from largest to smallest. The leading run of equal values is the answer. This works, but sorting costs more than one scan when only the maximum matters.',
  'alt-single-pass': 'Track the best side and its count in a single pass. Each rectangle either resets the count, adds one to it, or is ignored. This uses one scan and two numbers of extra space.',
  'select-single-pass': 'The single pass is the approach we keep. It reads each rectangle once, holds two numbers, and never needs the full list of sides. The reset and tie rules cover every requirement above.',
}

// Why each trace phase happens. The frame's own message says what happened on this rectangle.
const PHASE_REASON = {
  side: 'The square for a rectangle is limited by its shorter edge.',
  best: 'A larger side beats every earlier side, so the old count no longer counts.',
  tie: 'An equal side is another valid winner, so the count goes up.',
  done: 'Every rectangle has been read, so the count is final.',
}

const IMPL_PHASE = {
  'impl-side': 'side',
  'impl-best': 'best',
  'impl-tie': 'tie',
  'impl-done': 'done',
}

const EMPTY_BEAT = {
  side: 'Every rectangle reads its side in this phase, so this run has none to show.',
  best: 'No rectangle in this run becomes a new largest side after the first one.',
  tie: 'No rectangle in this run ties the current best side.',
  done: 'The run has not produced its final frame.',
}

// Returns the narrated beats for one scene. Implementation scenes draw their beats from the trace frames of one phase.
export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  const phase = IMPL_PHASE[scene.id];
  if (phase) {
    const steps = run.frames.filter(frame => frame.phase === phase);
    if (!steps.length) return [{ title: scene.title, narration: EMPTY_BEAT[phase] }];
    return steps.map(step => ({ title: scene.title, narration: `${PHASE_REASON[phase]} ${step.message}`, step }));
  }
  const text = TEXT[scene.id] ?? scene.title;
  return [{ title: scene.title, narration: text }];
}

// The shorter side of each rectangle, in order. The square the rectangle can hold.
export function sidesOf(rectangles) {
  return rectangles.map(([w, h]) => Math.min(w, h));
}

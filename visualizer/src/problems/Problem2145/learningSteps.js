// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are invented here, not copied from any problem statement.
export const edgeExamples = {
  single: { differences: [7], lower: 0, upper: 7 },
  zeros: { differences: [0, 0], lower: 5, upper: 5 },
  rising: { differences: [1, 1], lower: 0, upper: 2 },
  tooWide: { differences: [2, 3], lower: 0, upper: 4 },
  mixed: { differences: [3, -5, 2], lower: -4, upper: 4 },
  large: { differences: [60000, -30000, -20000], lower: -100000, upper: 100000 },
}

const TEXT = {
  'input-output': 'The input is a list of differences between neighbouring hidden values, plus an inclusive lower and upper limit for every hidden value. The output is how many hidden sequences fit those limits. Each sequence is fixed by its first value.',
  'expected-answer': 'The answer is a count, so it is zero when no sequence fits and a positive number otherwise. The examples below show how the count follows from the differences and the limits.',
  'prefix-range-rule': 'Every hidden value is the first value plus a running total of differences, so the shape of the sequence never changes. Only the first value moves. The lowest and highest running totals decide how far the sequence stretches.',
  'free-start': 'The first hidden value can be any integer that keeps the whole sequence inside the limits. Changing it shifts the entire sequence up or down by the same amount. The shape stays fixed.',
  'track-span': 'Walk the differences and keep the lowest and highest running total seen so far. Their gap is the span the sequence needs. A span wider than the limit window makes the answer zero.',
  'slide-window': 'The limit window has upper minus lower room. The span uses up part of it, and the first value can slide through what remains. The number of positions is the leftover room plus one.',
  'try-every-start': 'One simple method tries every possible first value and checks the full sequence each time. It is correct because each start is tested directly. Its cost grows with the size of the limit window times the number of differences.',
  'build-each-sequence': 'Another method builds each candidate sequence explicitly and checks its values one by one. It repeats the same work for every start. The shape is the same for all starts, so that repetition is wasted.',
  'prefix-span-formula': 'Tracking the lowest and highest running total gives the span in one pass. The count then comes from one subtraction and one addition. This avoids trying starts one by one.',
  'chosen-strategy': 'Use one pass for the running total and its lowest and highest values, then count the leftover room. Each difference is read once, so the work is linear in the number of differences.',
  'edge-single-step': 'One difference of 7 gives two values: the start and the start plus 7. With limits 0 to 7, the start must be 0, so exactly one sequence fits.',
  'edge-zero-steps': 'Zero differences keep every value equal to the first value. The span is zero, so any start inside the limits works. With lower and upper both 5, only the start 5 fits.',
  'edge-all-positive': 'Rising steps push every later value above the first, so the span is the final running total. Here the span equals the window, so the start has exactly one choice.',
  'edge-span-too-wide': 'Steps 2 and 3 make the running totals reach 0, 2 and 5, a span of 5. The limit window is only 4 wide, so no start can keep all values inside, and the answer is zero.',
  'edge-span-exact': 'When the span equals the window exactly, the first value is pinned to one position at the lower limit. This is the boundary between zero and one sequence.',
  'edge-point-window': 'When lower equals upper, every value must be the same number. Only a sequence with no net change between its values can fit, and the start is then forced to that single number.',
  'edge-mixed-signs': 'Steps that go up and down make the running total wander. The lowest total is -2 and the highest is 3, so the span is 5. With a window of 8 there are four valid starts.',
  'edge-large-values': 'Large steps stay within the integer range, and the same formula still applies. The span is 60000, the window is 200000, so the answer is 140001 starts.',
}

// Implementation scenes read the trace frames by phase; the walkthrough scene is handled by the trace itself.
const IMPLEMENTATION = {
  'walk-offsets': { phase: 'walk', text: 'Start the running total at zero, which is the first value itself. Each step adds the difference to it.' },
  'track-extent': { phase: 'extent', text: 'After each step, the lowest and highest running totals are updated. Their gap is the span.' },
  'count-starts': { phase: 'done', text: 'The count is the window minus the span, plus one. If that is negative, no sequence fits.' },
}

const EDGE = {
  'edge-single-step': 'A single step is the simplest case: the span is that step, and the window decides how many starts remain.',
  'edge-zero-steps': 'With every difference zero, the span is zero, so the count is just the number of values in the window.',
  'edge-all-positive': 'When every difference is positive, the running totals only grow, so the highest total is the span.',
  'edge-span-too-wide': 'A span wider than the window leaves no room for a start, so the answer is zero.',
  'edge-span-exact': 'If the span equals the window exactly, exactly one start fits.',
  'edge-point-window': 'When lower equals upper, the window holds one value, so the span must be zero for any sequence to fit.',
  'edge-mixed-signs': 'Differences of both signs make the running total move up and down. The lowest and highest totals still define the span.',
  'edge-large-values': 'Large differences need no special handling; the same subtraction and addition give the count.',
}

// One beat per trace frame for the implementation scenes; a text beat when no frame matches.
export function getLearningSteps({ scene, run }) {
  const implementation = IMPLEMENTATION[scene.id]
  if (implementation) {
    const frames = (run?.frames ?? []).filter(frame => (frame.kind ?? frame.phase) === implementation.phase)
    if (frames.length) {
      return frames.map(frame => ({ title: scene.title, narration: `${implementation.text} ${frame.message}`, step: frame }))
    }
    return [{ title: scene.title, narration: implementation.text }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}

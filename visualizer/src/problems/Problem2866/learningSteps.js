// Pure helpers for the guided story. No JSX here, so the node tests can import this file directly.

// Six authored tower-limit lists for the requirement scenes. None is copied from a problem statement.
export const edgeExamples = {
  single: [7],
  tie: [3, 3, 3, 3],
  descending: [6, 4, 2],
  ascending: [2, 4, 6],
  tallBetween: [1, 20, 1],
  dip: [4, 1, 4],
}

// Each edge-case scene names the authored example it demonstrates.
export const EDGE_EXAMPLE_KEYS = {
  'edge-single-tower': 'single',
  'edge-equal-caps': 'tie',
  'edge-uniform-limits': 'tie',
  'edge-peak-left-boundary': 'descending',
  'edge-peak-right-boundary': 'ascending',
  'edge-tall-between-short': 'tallBetween',
  'edge-shared-peak-once': 'dip',
  'edge-height-bounds': 'tallBetween',
}

// Implementation scene id -> the trace phase whose frames it narrates.
export const IMPLEMENTATION_PHASES = {
  'setup-sums': 'setup',
  'left-arm': 'left',
  'right-arm': 'right',
  'peak-total': 'best',
  'result': 'done',
}

// Lead-in sentences for each trace phase; the frame's own message follows them.
const PHASE_LEAD = {
  setup: 'The method starts with two zeroed sum arrays, one for each arm of every peak. Nothing is capped until a tower is visited.',
  left: 'The left pass keeps a stack of towers. Popping every tower at least as tall as the current one leaves the nearest shorter tower as the anchor.',
  right: 'The right pass repeats the same stack walk from the other end to build the right arm sums. Its anchor is the nearest shorter tower on the right.',
  best: 'The peak total adds the two arm sums and subtracts the peak height once, because that tower was counted in both arms.',
  done: 'Every peak has been compared, so the largest total is the answer.',
}

// Narration for every text scene. Each entry is two to four sentences.
const TEXT = {
  'input-output': 'The input is one list of tower limits, each a whole number, with between one and twelve entries in this visualization. The output is the largest total height of a valid mountain. A valid mountain rises to a single peak and never exceeds any tower limit.',
  'expected-answer': 'For the current input, the answer is the best total over all peaks. Each peak is tried through its left and right arms, and the largest total wins. The number shown at the end is the value the trace returns.',
  'mountain-rule': 'A mountain has one peak, and heights never go up as you move away from it. Each tower can be lowered to any height up to its limit, but never raised. That is why the peak keeps its own limit while every other tower is capped.',
  'edge-single-tower': 'With one tower, the only peak is that tower and its total is simply its limit. There are no arms to cap. The answer equals that limit.',
  'edge-equal-caps': 'When neighbouring limits are equal, the stack pops the earlier equal tower, so the anchor is always a strictly shorter tower or the boundary. Both equal towers still count at their own limit. Equal limits never block a valid anchor.',
  'edge-uniform-limits': 'When every limit is the same, no tower is shorter than any other, so every arm reaches the boundary. Each peak then takes the full span at that one height. The total is the limit multiplied by the number of towers.',
  'edge-peak-left-boundary': 'With limits falling from left to right, the best peak is the first tower. Its right arm drops with the falling skyline and nothing on the left needs capping. The whole mountain stays at or below the first limit.',
  'edge-peak-right-boundary': 'With limits rising from left to right, the best peak is the last tower. The left arm is capped by the rising slope. The result mirrors the descending case.',
  'edge-tall-between-short': 'A very tall tower between two short ones cannot keep its height on both sides. Its arms are capped down to the short neighbours, so only its own tower reaches the full limit. The total is the tall limit plus the two short neighbours.',
  'edge-shared-peak-once': 'A peak belongs to both its left sum and its right sum, so its limit is added twice. The total subtracts that one copy so the peak counts once. Towers on either side of a low dip are capped to the dip height.',
  'edge-height-bounds': 'Limits in this visualization run from one to twenty. A peak total is never smaller than its own limit. The example reaches the top of that range, so the arms show how much a large limit can lift a mountain.',
  'cap-the-arms': 'A mountain under the limits is built by lowering towers, never raising them. Picking a peak fixes its height, and every tower between it and a shorter neighbour is capped to the lower value. The arms are therefore a running minimum outward from the peak.',
  'stack-anchor': 'For one side, the first tower shorter than the current one is the anchor: everything between the anchor and the current tower is capped at the current height. A stack of candidate anchors finds this in order. Taller towers are popped because they can no longer be anchors.',
  'double-count': 'A peak belongs to both its left and right sums, so its height is added twice. Subtracting one copy gives the total for that mountain. Comparing all peak totals then gives the answer.',
  'try-every-peak': 'One option is to fix each peak and scan outward, capping each side with a running minimum. The scan is simple and clearly correct. Doing that for every peak costs quadratic time when there are many towers.',
  'scan-both-arms': 'A cleaner per-peak view keeps a running minimum while walking left and right. It still repeats the walk for each peak. The total work therefore grows with the square of the number of towers.',
  'prefix-stacks': 'Monotonic stacks let each arm sum reuse the sum already stored at its anchor, so no arm is walked again. Each tower is pushed and popped at most once per pass. The work becomes linear, with the stack as the only extra memory.',
  'chosen-strategy': 'Use monotonic stacks for both arms and combine them at each peak. Each pass reads each tower once and reuses an earlier sum at the anchor. The implementation scenes follow this approach.',
}

function beat(scene, step) {
  const lead = PHASE_LEAD[step.phase] ?? ''
  return { title: scene.title, narration: `${lead} ${step.message}`.trim(), step }
}

// One beat per trace frame for the implementation scenes; the whole trace for the walkthrough; one text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (scene.source === 'algorithm-trace') return run ? run.frames.map(step => beat(scene, step)) : []
  const phase = IMPLEMENTATION_PHASES[scene.id]
  if (phase) return run ? run.frames.filter(frame => frame.phase === phase).map(step => beat(scene, step)) : []
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

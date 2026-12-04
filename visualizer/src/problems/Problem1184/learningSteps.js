// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.
// Every example here is authored for teaching; none is taken from a problem statement.

// Fixed inputs for the requirement scenes that show one edge case each.
export const edgeExamples = {
  'edge-same-stop': { distance: [3, 5, 2, 7], start: 2, destination: 2 },
  'edge-adjacent-stops': { distance: [6, 1, 9, 4], start: 1, destination: 2 },
  'edge-reversed-stops': { distance: [2, 8, 5, 3], start: 3, destination: 1 },
  'edge-equal-arcs': { distance: [4, 4, 4, 4], start: 0, destination: 2 },
  'edge-zero-length': { distance: [0, 6, 0, 2], start: 0, destination: 2 },
  'edge-wrap-around': { distance: [5, 2, 9, 4, 1], start: 0, destination: 3 },
  'edge-minimal-loop': { distance: [7], start: 0, destination: 0 },
  'edge-large-values': { distance: [10000, 9999, 10000, 1, 10000], start: 0, destination: 2 },
}

// Same arithmetic as the solver, written out for the scenes: stop order, total, forward arc, other arc, answer.
export function arcs({ distance, start, destination }) {
  const lo = Math.min(start, destination)
  const hi = Math.max(start, destination)
  const total = distance.reduce((sum, length) => sum + length, 0)
  let forward = 0
  for (let i = lo; i < hi; i++) forward += distance[i]
  const other = total - forward
  return { lo, hi, total, forward, other, result: Math.min(forward, other) }
}

const sentence = (input, lead) => {
  const { forward, other, result } = arcs(input)
  return `${lead} The forward arc is ${forward}, the other arc is ${other}, and the shorter one is ${result}.`
}

const EDGE_LEAD = {
  'edge-same-stop': 'The start and destination are the same stop, so there is no forward walk to make.',
  'edge-adjacent-stops': 'The two stops are neighbours, so the forward arc is a single edge.',
  'edge-reversed-stops': 'The destination comes before the start in the list, so the stops are put in order first.',
  'edge-equal-arcs': 'Both arcs cover the same length, so either one can be the answer.',
  'edge-zero-length': 'Zero-length edges add nothing, so they do not change the length of the arc they sit on.',
  'edge-wrap-around': 'The other arc passes the end of the list and comes back to the start, so it uses the last edges.',
  'edge-minimal-loop': 'The loop has only one edge and both stops are the same, so no travel is needed.',
  'edge-large-values': 'The lengths are close to the maximum, so the sums are large, but the arithmetic is unchanged.',
}

const TEXT = {
  'input-output': 'The input is a loop of edge lengths, plus a start stop and a destination stop. Edge i joins stop i to the next stop around the loop. The output is one number: the length of the shorter route between the two stops.',
  'expected-answer': 'The answer is a single length, the smaller of the two arcs between the stops. It is never more than half of the loop total. The walkthrough below shows the number for the current input.',
  'two-arcs-rule': 'Two stops cut the loop into two arcs. Each edge lies on exactly one of the arcs, so the two arc lengths add up to the loop total. Nothing is counted twice and nothing is skipped.',
  'shorter-rule': 'The answer is the smaller of the two arc lengths. The larger arc is a wrong answer even when it is easier to compute. When the arcs tie, both give the same length.',
  'one-arc-enough': 'Adding up one arc needs only the edges between the two stops, which is a single pass. The other arc would need its own pass over its own edges. The loop total is a way to avoid that second pass.',
  'loop-total-gives-other': 'The loop total is one pass over every edge, and it is computed once. Subtracting the forward arc from it leaves exactly the edges that are not on the forward arc. That remainder is the other arc.',
  'subtraction-is-exact': 'Subtraction is exact here because every edge is counted once in the total and at most once in the forward arc. The remainder therefore counts exactly the edges on the other arc. Nothing is estimated.',
  'sum-both-arcs': 'Walk the forward arc and add its edges, then walk the other arc and add its edges separately. Each edge is read once, so the time is O(n) and the extra space is O(1). It is simple, but the two walks need two sets of loop bounds.',
  'total-minus-arc': 'Add the whole loop once, add the forward arc, and subtract. This reads about n plus k edges, where k is the forward arc length, so it reads a little more than two walks. It needs only one set of bounds for the forward arc, which keeps the code short.',
  'prefix-sums': 'Build prefix sums over the doubled loop once, so that any arc is the difference of two stored values. Each query then takes O(1) time after O(n) preprocessing and O(n) extra space. For one query this costs more memory than walking, but it pays off when many pairs are asked.',
  'chosen-strategy': 'The chosen method is total minus one arc: one pass for the loop total and one walk over the forward edges. It runs in O(n) time with O(1) extra space. Ordering the stops first keeps the forward walk simple.',
}

// Implementation scenes take one beat per trace frame with the matching phase.
const TRACE_PHASE = {
  'order-stops': 'start',
  'loop-total': 'circle',
  'forward-gap': 'forward',
  'other-side': 'compare',
  'shorter-side': 'done',
}

const FALLBACK = {
  'forward-gap': 'The stops match, so the forward walk has no edges and adds nothing to the sum.',
}

// Edge-case scenes state their own answer in the narration, so the test can check it against the trace.
export function edgeNarration(id) {
  return [EDGE_LEAD[id], sentence(edgeExamples[id], '').trim()].join(' ')
}

// One beat per trace frame for the implementation scenes; a single narrated beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = TRACE_PHASE[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: step.message, step }))
    return [{ title: scene.title, narration: FALLBACK[scene.id] ?? scene.title }]
  }
  if (edgeExamples[scene.id]) return [{ title: scene.title, narration: edgeNarration(scene.id) }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

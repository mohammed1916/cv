// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any statement.
export const edgeExamples = {
  single: [0, 7, 0],
  equal: [0, 2, 0, 2, 0],
  nines: [0, 9, 9, 9, 0],
  mixed: [0, 4, 4, 0, 6, 0, 1, 2, 3, 0],
  trailing: [0, 6, 0, 4, 0],
  longest: [0, ...Array(12).fill(9), 0],
}

// Expected merged list for each example, computed from the same trace the visualizer draws.
export const edgeAnswers = Object.fromEntries(
  Object.entries(edgeExamples).map(([key, nodes]) => [key, buildTrace({ nodes }).result]),
)

// Maps each edge-case scene to the example that teaches it.
const EDGE = {
  'edge-single-node-run': { key: 'single', text: 'A run can hold one value. The zero before it and the zero after it close that single node, so its sum is the value itself.' },
  'edge-one-node-runs': { key: 'equal', text: 'Each run here holds one value. Each run produces one output node, so the output keeps the same values in the same order.' },
  'edge-sum-above-nine': { key: 'nines', text: 'Each value is at most nine, but a run can add several of them. Three nines in one run give one node holding twenty-seven.' },
  'edge-run-order': { key: 'mixed', text: 'Runs appear in the list order, so the merged nodes keep that order. Runs of different lengths still each produce exactly one node.' },
  'edge-trailing-delimiter': { key: 'trailing', text: 'The final zero closes the last run and adds no value of its own. The list ends at that zero, so no extra node is created after it.' },
  'edge-longest-list': { key: 'longest', text: 'The visualizer allows up to fourteen nodes. Even a long run of values becomes one output node holding the whole sum.' },
  'edge-no-empty-runs': { key: 'single', text: 'Two zeros in a row would mean an empty run with no values to add. The input check rejects that shape, so every run here has at least one value.' },
  'edge-equal-sums': { key: 'equal', text: 'Two runs can have the same sum. Each run still gets its own node, so equal sums are not merged together.' },
}

const TEXT = {
  'input-output': 'The input is a linked list of values that starts and ends with zero. The output is a list with one node for each run of values between two zeros, where each node holds the sum of its run.',
  'expected-answer': 'For the current list, the merged result is shown below. Each number is the sum of one run, in the same order the runs appear.',
  'merge-rule': 'Every run of non-zero values between two zeros becomes one node. That node holds the sum of the run. The zeros themselves do not appear in the output.',
  'delimiters': 'The zeros are boundaries, not data. Each zero ends the run before it and starts the next one. Once you see that, the list is just a sequence of runs.',
  'running-sum': 'You can carry one number while you move along the list. Each non-zero value is added into that number, so the whole run is summed in one pass.',
  'emit-on-zero': 'When a zero arrives, the running sum is complete. Writing it to the output and resetting the sum to zero prepares for the next run.',
  'collect-then-sum': 'You could first copy each run into its own array, then sum each array. This is correct, but it stores every value a second time.',
  'rebuild-list': 'You could build a new linked list with a dummy head and append one node per run. This matches the output shape, but it needs extra node objects.',
  'single-pass': 'A single pass keeps one running sum and appends to the result at each zero. It uses constant extra space beyond the output and reads each node once.',
  'chosen-strategy': 'Walk the list once with a running sum. At each zero, append the sum and reset it. Each node is read exactly once.',
}

// Trace phase each implementation scene draws from.
const PHASE_SCENES = { 'phase-start': 'start', 'phase-walk': 'walk', 'phase-done': 'done' }
const PHASE_LEAD = {
  start: 'The head is a zero, so the first run has not started yet. The result list begins empty and the running sum begins at zero.',
  walk: 'Each node after the head is either a value to add or a zero that closes the run. Only the current node changes in this step.',
  done: 'No nodes remain after the final zero. The result list holds every merged sum, in order.',
}

// One beat per frame for implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_SCENES[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.kind === phase || frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_LEAD[phase]} ${step.message}`, step }))
    return [{ title: scene.title, narration: `${PHASE_LEAD[phase]} This input has no step for this phase.` }]
  }
  if (EDGE[scene.id]) return [{ title: scene.title, narration: EDGE[scene.id].text }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

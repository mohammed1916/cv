// Guided-story scenes for Problem 739. Every picture is a real trace frame from buildTrace, drawn with the same
// DailyTemperaturesScene the interactive view uses, so the highlighted day, answer row and stack match the code line.
import DailyTemperaturesScene from './DailyTemperaturesScene'
import { buildTrace } from './algorithm.js'

// Implementation scenes show only the frames of one phase. Both "impl-<phase>" ids and bare phase ids are accepted.
const PHASE_BY_SCENE = {
  'impl-start': 'init', 'impl-init': 'init',
  'impl-loop': 'iterate', 'impl-iterate': 'iterate', 'impl-scan': 'iterate',
  'impl-compare': 'compare',
  'impl-pop': 'pop',
  'impl-resolve': 'resolve', 'impl-record': 'resolve',
  'impl-push': 'push',
  'impl-done': 'done', 'impl-return': 'done',
}
const PHASES = new Set(['init', 'iterate', 'compare', 'pop', 'resolve', 'push', 'done'])

// Authored inputs for edge scenes; chosen for this visualizer, not taken from any problem statement.
const EDGE_INPUTS = {
  'edge-equal': [55, 55, 55],
  'edge-equal-temperature': [55, 55, 55],
  'edge-falling': [90, 80, 70, 60],
  'edge-no-warmer': [90, 80, 70, 60],
  'edge-single-day': [64],
  'edge-rising': [40, 50, 60, 70],
}
const SAMPLE = [61, 58, 63, 57, 57, 66, 52]

const TEXT = {
  'input-output': 'The input lists one temperature per day. The output gives, for each day, how many days pass before a strictly hotter day arrives, or 0 if none ever does.',
  'expected-answer': 'The answer row under the temperatures is the final result for the current input.',
  'intuition-stack': 'Days that are still waiting for a hotter day form a stack whose temperatures never rise from bottom to top. A new hot day settles the waiting days from the top down until it meets one at least as warm.',
  'chosen-strategy': 'The decreasing stack is chosen. Each day is pushed once and popped at most once, so the whole pass is linear.',
  'alt-nested-scan': 'Scanning forward from every day finds the same answers but may walk past the same days many times, giving quadratic time.',
  'edge-equal': 'A day with the same temperature is not hotter, so equal days stay on the stack and keep waiting.',
  'edge-equal-temperature': 'A day with the same temperature is not hotter, so equal days stay on the stack and keep waiting.',
  'edge-falling': 'When temperatures only fall, nothing is ever popped and every day ends with 0.',
  'edge-no-warmer': 'When temperatures only fall, nothing is ever popped and every day ends with 0.',
  'edge-single-day': 'A single day has no later day at all, so its answer is 0.',
  'edge-rising': 'When every day is hotter than the one before, each push is preceded by exactly one pop and every answer is 1.',
}

function phaseFor(id) {
  if (PHASE_BY_SCENE[id]) return PHASE_BY_SCENE[id]
  if (PHASES.has(id)) return id
  return null
}

// Beat title from the frame itself, so the caption names the operation that just happened.
function titleFor(frame) {
  switch (frame.phase) {
    case 'init': return 'Start with zeros and an empty stack'
    case 'iterate': return `Read day ${frame.i} (${frame.t})`
    case 'compare': return `Compare day ${frame.stack[frame.stack.length - 1]} with day ${frame.i}`
    case 'pop': return `Pop day ${frame.j}`
    case 'resolve': return `Day ${frame.j} waits ${frame.res[frame.j]} days`
    case 'push': return `Push day ${frame.i}`
    default: return 'Return the answers'
  }
}

const toBeat = frame => ({ title: titleFor(frame), narration: `${frame.message} ${frame.why ?? ''}`.trim(), frame, step: frame })

// Beats for the guided story, built from the real trace frames of the current run (or an authored run for edge scenes).
export function getLearningSteps({ scene, run } = {}) {
  const id = scene?.id ?? scene
  const edge = EDGE_INPUTS[id]
  if (edge) {
    const last = buildTrace(edge).frames.at(-1)
    return [{ title: scene?.title ?? titleFor(last), narration: `${TEXT[id]} ${last.message}`, frame: last, step: last, input: edge }]
  }
  const frames = run?.frames?.length ? run.frames : buildTrace(SAMPLE).frames
  const phase = phaseFor(id)
  if (phase) {
    const picked = frames.filter(frame => frame.phase === phase)
    if (picked.length) return picked.map(toBeat)
    return [{ title: scene?.title ?? phase, narration: 'This operation does not happen for the current input.', frame: null }]
  }
  if (TEXT[id]) {
    const frame = id === 'intuition-stack' || id === 'chosen-strategy'
      ? frames.find(f => f.phase === 'resolve') ?? frames.at(-1)
      : frames.at(-1)
    return [{ title: scene?.title ?? titleFor(frame), narration: TEXT[id], frame, step: frame }]
  }
  // Unknown scene id: walk the whole run one frame at a time.
  return frames.map(toBeat)
}

export default function LearningScenes({ scene, beat, run, step }) {
  const frame = beat?.frame ?? step ?? run?.frames?.at(-1)
  if (!frame) return <p role="status">{beat?.narration ?? scene?.title ?? 'Enter valid input to see this scene.'}</p>
  const compare = frame.compare
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <DailyTemperaturesScene step={frame} run={run} />
    {compare && <p aria-label="Comparison" style={{ margin: 0 }}>
      <strong>{compare.left.label} {compare.op} {compare.right.label}</strong>: {compare.left.value} {compare.op} {compare.right.value}. {compare.verdict}
    </p>}
    <p role="status" style={{ margin: 0 }}>{frame.message}</p>
  </div>
}

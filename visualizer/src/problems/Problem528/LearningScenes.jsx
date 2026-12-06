// Guided-story scenes for Problem 528. Every beat is taken from one frame of the same trace the
// walkthrough uses, so the picture and the narration always describe the same state.
import RandomPickWithWeightScene from './RandomPickWithWeightScene'

// Scene id -> the trace phase (and optional pseudocode line) whose frames it covers.
const SCENES = {
  'prefix-build': { phase: 'compute_prefix' },
  'draw-target': { phase: 'pick_start' },
  'halve-range': { phase: 'binary_search', line: 5 },
  'probe-middle': { phase: 'binary_search', line: 7 },
  'compare-middle': { phase: 'binary_search', line: 8 },
  settle: { phase: 'pick_result' },
  finish: { phase: 'done' },
}

// Narration is written from the frame's own numbers, so each beat states what that frame holds.
const narrate = {
  'prefix-build': frame => `Weight ${frame.weights[frame.prefix.length - 1]} is added to the running total, which is now ${frame.total}. That index will own exactly that many integers.`,
  'draw-target': frame => `The integers 0 to ${frame.total - 1} are the possible targets. The demo target is ${frame.target}, and the search starts over indices ${frame.lo} to ${frame.hi}.`,
  'halve-range': frame => `The search range is now lo = ${frame.lo} and hi = ${frame.hi}. Each round keeps the half that must still contain the answer.`,
  'probe-middle': frame => `The middle index is ${frame.mid}. Its prefix value ${frame.prefix[frame.mid]} is the right edge of that index's integers.`,
  'compare-middle': frame => frame.compare
    ? `Compare prefix[${frame.mid}] = ${frame.compare.left.value} with the target ${frame.target}: ${frame.compare.verdict}`
    : `Compare the middle prefix with the target ${frame.target} to choose the next half.`,
  settle: frame => `lo = hi = ${frame.lo}, so index ${frame.lo} is the only candidate. Its interval holds the target ${frame.target}.`,
  finish: frame => `Return index ${frame.index}. Over all targets, it is returned for exactly ${frame.weights[frame.index]} of the ${frame.total} equally likely integers.`,
}

const titles = {
  'prefix-build': 'Build the prefix sums',
  'draw-target': 'Draw the target',
  'halve-range': 'Set the search range',
  'probe-middle': 'Probe the middle index',
  'compare-middle': 'Compare and halve',
  settle: 'Settle on one index',
  finish: 'Return the pick',
}

const matches = (spec, frame) => frame.phase === spec.phase && (spec.line === undefined || frame.activeLine === spec.line)

// Returns one beat per matching frame, in trace order: { title, narration, frame }.
export function getLearningSteps({ scene, run }) {
  const spec = SCENES[scene?.id]
  if (!spec || !run?.frames) return []
  return run.frames
    .filter(frame => matches(spec, frame))
    .map(frame => ({
      title: titles[scene.id],
      narration: narrate[scene.id]({ ...frame, weights: run.input }),
      frame,
    }))
}

// Renders the shared weight-interval scene for one frame of the trace.
export default function RandomPickLearningScene({ frame }) {
  const run = { input: frame.weights }
  return <RandomPickWithWeightScene run={run} step={frame} />
}

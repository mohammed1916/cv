import ArrayNestingScene from './ArrayNestingScene'

// Guided-learning scene for Problem 565 (Array Nesting). It draws one trace frame at a time
// from algorithm.js, so the visual always matches the state the solver actually reached.
export default function ArrayNestingLearningScene({ run, step }) {
  const frame = step ?? run?.frames?.[0]
  if (!run || !frame) return null
  return <ArrayNestingScene run={run} step={frame} />
}

const PHASE_TITLES = {
  init: 'Set up the flags',
  scan: 'Pick an unvisited start',
  skip: 'Skip a counted index',
  start: 'Begin a walk',
  check: 'Is this index new?',
  mark: 'Mark it visited',
  jump: 'Follow the pointer',
  count: 'Count the step',
  record: 'Keep the longest cycle',
  done: 'Answer',
}

// Returns one beat per real trace frame. Each beat's frame is the exact object from run.frames.
export function getLearningSteps({ scene, run } = {}) {
  const frames = run?.frames
  if (!Array.isArray(frames) || frames.length === 0) {
    throw new Error('Problem 565 learning steps need a built trace with frames.')
  }
  return frames.map((frame, index) => ({
    title: `${index + 1}. ${PHASE_TITLES[frame.phase] ?? frame.phase}`,
    narration: frame.why ?? frame.message ?? '',
    frame,
  }))
}

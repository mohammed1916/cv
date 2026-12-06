// Learning scenes for Problem 537. Every beat is one real trace frame from buildTrace, so the picture
// and the narration always describe the same computed state. The narration text is authored here.
import ComplexMultiplicationScene from './ComplexMultiplicationScene'

// Each scene id selects the trace frames of one phase, in order.
const SCENE_PHASE = {
  'start': 'init',
  'parse': 'parse',
  'real-part': 'calc_real',
  'imag-part': 'calc_imag',
  'finish': 'done',
}

const SCENE_NARRATION = {
  'start': 'Both inputs are strings in the form real+imaginaryi. Nothing has been computed yet; the goal is to find one complex number that equals their product.',
  'parse': 'Each string is split at the plus sign. The text before it is the real part, and the digits before the trailing i are the imaginary part. The minus sign stays attached to its own number.',
  'real-part': 'The real part of the product collects the terms that do not carry i, plus the term from i times i, which equals -1. That is why the product of the two imaginary parts is subtracted.',
  'imag-part': 'The imaginary part collects the two cross terms, the real part of one number times the imaginary part of the other. Both cross terms are added together.',
  'finish': 'Both parts are ready, so they are joined back into the same real+imaginaryi form that the input used.',
}

export function getLearningSteps({ scene, run }) {
  if (!run || !Array.isArray(run.frames)) return []
  const phase = SCENE_PHASE[scene?.id]
  const text = SCENE_NARRATION[scene?.id]
  if (!phase || !text) return []
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
}

// Renders the trace frame chosen by the walkthrough; without one, it shows the final frame of the run.
export default function ComplexMultiplicationLearningScene({ scene, run, step }) {
  if (!run || !Array.isArray(run.frames) || run.frames.length === 0) return null
  const frame = step ?? run.frames[run.frames.length - 1]
  return <ComplexMultiplicationScene run={run} step={frame} />
}

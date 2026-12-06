// Guided-story scenes for Monotone Increasing Digits. Every picture reuses the normal-view IndexedSequence on a real
// frame from buildTrace, so the digits, the highlighted position and the comparison match the solver exactly.
import { buildTrace } from './algorithm.js'
import IndexedSequence from '../../components/shared/IndexedSequence'

// Scene ids are declared here; storyGuide.json only lists phases.
export const SCENES = [
  { id: 'problem-goal', title: 'What we are looking for' },
  { id: 'intuition-first-drop', title: 'Why only the first drop matters' },
  { id: 'build-start', title: 'Split the number into digits' },
  { id: 'build-scan', title: 'Walk right while the digits rise' },
  { id: 'build-descent', title: 'Spot the first drop' },
  { id: 'build-lower', title: 'Lower a digit and check to its left' },
  { id: 'build-nine', title: 'Fill the tail with nines' },
  { id: 'done', title: 'Return the repaired number' },
  { id: 'edge-monotone', title: 'Digits already rise' },
  { id: 'edge-cascade', title: 'A lowering that ripples left' },
  { id: 'edge-zero', title: 'The value zero' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'We are handed a non-negative whole number. We want the biggest whole number that is not larger than it and whose digits, read left to right, never go down. Each digit may equal or exceed the one before it, but never fall below it.',
  'intuition-first-drop': 'Reason first: keeping the leftmost digits unchanged keeps the answer as large as possible. The prefix before the first drop already rises, so it can stay. At the drop, the left digit must shrink by one, because no choice of later digits can repair a drop. Once one digit has shrunk, the number is already below the original, so every digit after it can safely be the maximum, 9.',
}

// Authored edge inputs (not from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-monotone': { input: 2479, answer: 2479 },
  'edge-cascade': { input: 7772, answer: 6999 },
  'edge-zero': { input: 0, answer: 0 },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

// Narration built only from fields the trace frame records.
function narrate(frame) {
  const { phase, index, digits, compare } = frame
  const shown = digits.join('')
  switch (phase) {
    case 'start':
      return `The number is broken into ${digits.length} separate digit(s): ${digits.join(', ')}. The check starts by comparing position 0 with position 1.`
    case 'scan':
      return `Position ${index - 1} holds ${compare.left.value} and position ${index} holds ${compare.right.value}. The pair does not go down, so this part of the prefix can stay as it is and we move one step right.`
    case 'descent':
      return `Position ${index - 1} holds ${compare.left.value}, which is bigger than ${compare.right.value} at position ${index}. This is the first place the digits go down. Changing digits to the right cannot fix it, so the digit at position ${index - 1} has to shrink.`
    case 'lower':
      return index > 0 && digits[index - 1] > digits[index]
        ? `Position ${index} drops to ${digits[index]}, giving ${shown}. Now the ${digits[index - 1]} at position ${index - 1} is bigger than this lowered digit, which is a new drop, so the same repair moves one place left.`
        : `Position ${index} drops to ${digits[index]}, giving ${shown}. ${index > 0 ? `The ${digits[index - 1]} at position ${index - 1} does not exceed it, so the prefix still rises` : 'This is the leading digit, so nothing lies to its left'}. The lowering stops here, and the digits to its right will be refilled next.`
    case 'nine':
      return `Position ${index} becomes 9, giving ${shown}. A digit has already been made smaller to the left, so the number stays below the original whatever we put here, and 9 is the biggest digit allowed.`
    case 'done':
      return frame.changed === false
        ? `The scan reached the end without finding a drop, so the original number ${frame.result} is already valid and is returned as it is.`
        : `Every digit is now settled. Joining them gives ${frame.result}, the biggest number with non-decreasing digits that does not exceed the input.`
    default:
      return frame.why ?? frame.message
  }
}

function beatsFor(frames, title) {
  return frames.map(frame => ({ title, narration: narrate(frame), frame }))
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, answer } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (trace.result !== answer) throw new Error(`Edge scene ${id} expects ${answer}, solver gives ${trace.result}`)
    return beatsFor(trace.frames, title).map(beat => ({ ...beat, run: trace }))
  }
  const frames = run?.frames ?? []
  const byPhase = phase => beatsFor(frames.filter(f => f.phase === phase), title)
  if (id === 'build-start') return byPhase('start')
  if (id === 'build-scan') return byPhase('scan')
  if (id === 'build-descent') return byPhase('descent')
  if (id === 'build-lower') return byPhase('lower')
  if (id === 'build-nine') return byPhase('nine')
  if (id === 'done') return byPhase('done')
  // Unknown scene id: show the whole trace so the scene is never empty.
  return beatsFor(frames, title)
}

function roleAt(frame, i) {
  if (frame.phase === 'descent') return i === frame.index || i === frame.index - 1 ? 'pivot' : ''
  if (frame.phase === 'lower') return i === frame.index ? 'pivot' : ''
  if (frame.phase === 'scan') return i === frame.index || i === frame.index - 1 ? 'active' : ''
  if (frame.phase === 'nine') return i === frame.index ? 'nine' : ''
  return ''
}

function BeatView({ beat }) {
  const { frame } = beat
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    <IndexedSequence label="Digits of the working number" length={frame.digits.length} active={frame.index}
      valueAt={i => frame.digits[i]} roleAt={i => roleAt(frame, i)} />
    {frame.compare && <p>Comparison: {frame.compare.left.label} = {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} = {frame.compare.right.value}. {frame.compare.verdict}</p>}
    <p>{beat.narration}</p>
  </li>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  const pictured = beats.filter(beat => beat.frame)
  if (!pictured.length) return <>{beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}</>
  return <>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} />)}</ol>
  </>
}

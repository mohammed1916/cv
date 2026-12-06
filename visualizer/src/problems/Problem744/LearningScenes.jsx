// Guided-story scenes for Find Smallest Letter Greater Than Target. Every picture reuses the normal-view
// IndexedSequence on a real frame from buildTrace, so the range, midpoint and comparison match the solver.
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace } from './algorithm.js'

export const SCENES = [
  { id: 'problem-goal', title: 'What we are looking for' },
  { id: 'intuition-boundary', title: 'Why a sorted list lets us halve the search' },
  { id: 'start', title: 'Open the half-open range over every letter' },
  { id: 'inspect', title: 'One round: test the middle letter, keep one half' },
  { id: 'done', title: 'Read the answer at lo, wrapping if needed' },
  { id: 'edge-wrap', title: 'No letter is greater: wrap to the front' },
  { id: 'edge-equal', title: 'Equal letters do not count' },
  { id: 'edge-before', title: 'Target sits before every letter' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'We are handed a list of lowercase letters in alphabetical order (repeats allowed) and one probe letter. We want the earliest letter in the list that comes strictly after the probe. If nothing in the list comes after it, the list is treated as circular and the very first letter is the answer.',
  'intuition-boundary': 'Reason first: in a sorted list, the letters that are not after the probe form one solid block at the front, and the letters that are after it form one block at the back. The answer is simply where the back block begins. Testing any middle letter tells us which block it is in, so half of the remaining positions can be dropped with a single comparison.',
}

// Authored edge inputs (not from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-wrap': { input: { letters: ['d', 'h', 'k'], target: 'p' }, answer: 'd' },
  'edge-equal': { input: { letters: ['b', 'e', 'e', 'e', 'r'], target: 'e' }, answer: 'r' },
  'edge-before': { input: { letters: ['m', 'n', 's', 'w'], target: 'c' }, answer: 'm' },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

// Narration built only from fields the trace frame records, plus the input letters.
function narrate(frame, input) {
  const { letters, target } = input
  const n = letters.length
  switch (frame.phase) {
    case 'start':
      return `lo = 0 and hi = ${n}: the answer could be any index from 0 up to ${n}, where ${n} itself means "past the end". Nothing has been ruled out yet for the probe '${target}'.`
    case 'right':
    case 'keep': {
      const { mid, testedLo, testedHi, lo, hi } = frame
      const range = testedLo !== undefined ? `The range was [${testedLo}, ${testedHi}), so its middle is index ${mid}. ` : `The middle index tested is ${mid}. `
      return frame.phase === 'right'
        ? `${range}'${letters[mid]}' is not after '${target}'${letters[mid] === target ? ' (an equal letter does not count as after)' : ''}, so index ${mid} and everything left of it are in the front block. lo moves to ${lo}, leaving [${lo}, ${hi}) with ${hi - lo} position(s).`
        : `${range}'${letters[mid]}' comes after '${target}', so index ${mid} is in the back block and might be where it begins. hi drops to ${hi}, keeping mid as a candidate; [${lo}, ${hi}) has ${hi - lo} position(s) left.`
    }
    case 'done': {
      const wraps = frame.wraps ?? frame.lo === n
      return wraps
        ? `lo and hi met at ${frame.lo}, which is past the last letter: no letter comes after '${target}'. Taking lo modulo ${n} wraps to index 0, so the answer is '${frame.result}'.`
        : `lo and hi met at ${frame.lo}. That is where the back block starts, so '${frame.result}' at index ${frame.lo} is the earliest letter after '${target}'.`
    }
    default:
      return frame.why ?? frame.message
  }
}

function beatsFor(frames, title, input) {
  return frames.map(frame => ({ title, narration: narrate(frame, input), frame }))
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
    return beatsFor(trace.frames, title, trace.input).map(beat => ({ ...beat, run: trace }))
  }
  const frames = run?.frames ?? []
  const input = run?.input
  if (!input) return []
  if (id === 'start') return beatsFor(frames.filter(f => f.phase === 'start'), title, input)
  if (id === 'inspect' || id === 'update') return beatsFor(frames.filter(f => f.phase === 'right' || f.phase === 'keep'), title, input)
  if (id === 'done') return beatsFor(frames.filter(f => f.phase === 'done'), title, input)
  // Unknown scene id: show the whole search so the scene is never empty.
  return beatsFor(frames, title, input)
}

function roleAt(frame, i) {
  if (frame.mid === i) return 'mid'
  if (i === frame.lo && i === frame.hi - 1) return 'lo, hi'
  if (i === frame.lo) return 'lo'
  if (i === frame.hi) return 'hi'
  if (i > frame.lo && i < frame.hi) return 'range'
  return ''
}

function BeatView({ beat, run }) {
  const { frame } = beat
  const { letters, target } = run.input
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    <IndexedSequence label={`Letters (probe '${target}')`} length={letters.length} active={frame.mid ?? -1}
      valueAt={i => letters[i]} roleAt={i => roleAt(frame, i)} />
    <p>Range: lo = {frame.lo}, hi = {frame.hi}{frame.mid !== null ? `, tested mid = ${frame.mid}` : ''}{frame.lo === letters.length ? ' (lo is past the end)' : ''}</p>
    {frame.compare && <p>Comparison: {frame.compare.left.label} = '{frame.compare.left.value}' {frame.compare.op} {frame.compare.right.label} = '{frame.compare.right.value}'. {frame.compare.verdict}</p>}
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
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} run={beat.run ?? run} />)}</ol>
  </>
}

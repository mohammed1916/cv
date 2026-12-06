// Guided-story scenes for 1-bit and 2-bit Characters. Every picture is a frame produced by buildTrace,
// so the character starts, the covered bits and the walk index match the solver exactly.
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace } from './algorithm.js'

export const SCENES = [
  { id: 'problem-goal', title: 'What we must decide' },
  { id: 'intuition-left-to-right', title: 'Why decoding must start from the left' },
  { id: 'walk-start', title: 'The first character starts at bit 0' },
  { id: 'two-bit', title: 'A leading 1 takes the next bit with it' },
  { id: 'one-bit', title: 'A leading 0 stands alone' },
  { id: 'done', title: 'Where the walk lands decides the answer' },
  { id: 'edge-final-zero-in-pair', title: 'Edge: the final 0 belongs to a pair' },
  { id: 'edge-single-bit', title: 'Edge: only one bit' },
  { id: 'edge-consecutive-zeros', title: 'Edge: zeros in a row' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'A message is written in bits using two kinds of character: a single 0, or a pair that starts with 1 (either 10 or 11). The message always ends in a 0. We want to know whether that final 0 is a character by itself, or whether it is only the second half of a 10 pair.',
  'intuition-left-to-right': 'Reason first: looking at the final 0 alone cannot tell us its role, because the bit before it could be a pair start or a pair end. But the very first bit is always the start of a character, and once we know where one character starts, its first bit tells us exactly how long it is. So reading left to right, every character boundary is forced. We only need to see whether a boundary lands on the final bit.',
}

// Authored edge inputs (not from the problem statement). Each expected result is checked against the solver.
const EDGE_CASES = {
  'edge-final-zero-in-pair': { input: [1, 1, 1, 0], result: false },
  'edge-single-bit': { input: [0], result: true },
  'edge-consecutive-zeros': { input: [1, 0, 0, 0], result: true },
}

const sceneTitle = scene => SCENE_TITLES[scene.id] ?? scene.title ?? scene.id

function narrate(frame, run) {
  const n = run?.input?.length ?? 0
  if (frame.phase === 'start') return `${frame.message} ${frame.why}`
  if (frame.phase === 'done') return `${frame.why} Answer: ${frame.result}.`
  const left = n - 1 - (frame.phase === 'two' ? frame.index + 2 : frame.index + 1)
  const tail = left > 0 ? ` ${left} bit${left === 1 ? '' : 's'} remain before the final bit.` : left === 0 ? ' The walk is now at the final bit.' : ' The walk has gone past the final bit.'
  return `${frame.why}${tail}`
}

const beatsFor = (frames, run, title, extra = {}) => frames.map(frame => ({ title, narration: narrate(frame, run), frame, ...extra }))

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, result } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (trace.result !== result) throw new Error(`Edge scene ${id} expects ${result}, solver gives ${trace.result}`)
    return beatsFor(trace.frames, trace, title, { run: trace })
  }
  const frames = run?.frames ?? []
  const pick = test => beatsFor(frames.filter(test), run, title)
  switch (id) {
    case 'walk-start': return pick(f => f.phase === 'start')
    case 'two-bit': return pick(f => f.phase === 'two')
    case 'one-bit': return pick(f => f.phase === 'one')
    case 'done': return pick(f => f.phase === 'done')
    default: return beatsFor(frames, run, title)
  }
}

function Compare({ compare }) {
  if (!compare) return null
  return <p role="note" style={{ fontFamily: 'monospace' }}>
    {compare.left.label} = {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}: {compare.verdict}
  </p>
}

function BeatPicture({ beat, run }) {
  const { frame } = beat
  const source = beat.run ?? run
  const bits = source?.input ?? []
  const last = bits.length - 1
  return <figure style={{ margin: 0 }}>
    <figcaption><strong>{frame.message}</strong></figcaption>
    <IndexedSequence label="Bits (character starts are marked)" length={bits.length} active={frame.index <= last ? frame.index : undefined}
      valueAt={i => bits[i]}
      roleAt={i => (frame.covers?.includes(i) ? 'covered' : frame.starts?.includes(i) ? 'start' : i === last ? 'last bit' : '')} />
    <Compare compare={frame.compare} />
    <p>Walk index <output>{frame.index}</output> · final bit index <output>{last}</output>
      {frame.phase === 'done' && <> · last character is one bit: <output>{String(frame.result)}</output></>}</p>
  </figure>
}

// Renders the beat chosen by the guided journey; falls back to listing every beat of the scene.
export default function LearningScenes({ scene, run, beat }) {
  if (beat) {
    return <section>
      <h3>{beat.title ?? sceneTitle(scene ?? {})}</h3>
      {beat.run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
      {beat.frame && <BeatPicture beat={beat} run={run} />}
      <p>{beat.narration}</p>
    </section>
  }
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  return <section>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <ol>{beats.map((item, index) => <li key={index} style={{ marginBottom: 12 }}>
      {item.frame && <BeatPicture beat={item} run={run} />}
      <p>{item.narration}</p>
    </li>)}</ol>
  </section>
}

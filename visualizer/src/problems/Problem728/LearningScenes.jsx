// Guided-story scenes for Self Dividing Numbers. Every picture is a frame produced by buildTrace,
// so the digits checked, the divides/fails marks and the kept list match the solver exactly.
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace } from './algorithm.js'

// Scene ids are declared here; storyGuide.json lists phases only.
export const SCENES = [
  { id: 'problem-goal', title: 'What we are looking for' },
  { id: 'intuition-digits', title: 'Peel digits off with remainders' },
  { id: 'build-start', title: 'Start with an empty kept list' },
  { id: 'keep-number', title: 'Every digit divides: keep it' },
  { id: 'reject-zero', title: 'A zero digit rejects at once' },
  { id: 'reject-divisor', title: 'A digit that leaves a remainder rejects' },
  { id: 'done', title: 'Return the kept numbers' },
  { id: 'edge-zero-digit', title: 'A lone number with a zero digit' },
  { id: 'edge-single-keep', title: 'A one-number range that passes' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

// Long ranges produce thousands of frames; a scene shows at most this many examples of its kind.
const MAX_BEATS = 12

const TEXT = {
  'problem-goal': 'We scan a range of whole numbers and keep only those that every one of their own digits divides evenly. A digit 0 automatically disqualifies a number, because dividing by zero is impossible. The answer is the list of survivors in increasing order.',
  'intuition-digits': 'Reason first: n % 10 gives the last digit, and dividing by 10 (rounding down) drops it, so repeating both steps visits every digit from right to left without converting to text. Each digit must divide the original n, not the shrinking remainder, so we keep n untouched and work on a copy. As soon as one digit fails there is no point checking the rest, so the loop stops early.',
}

// Authored edge inputs (not from the problem statement). Each expected result is checked against the solver.
const EDGE_CASES = {
  'edge-zero-digit': { input: { left: 205, right: 205 }, result: [] },
  'edge-single-keep': { input: { left: 24, right: 24 }, result: [24] },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

const hasZero = frame => frame.digits.some(d => d.digit === 0)
const listText = list => (list.length ? list.join(', ') : 'none yet')

function narrate(frame) {
  if (frame.phase === 'start' || frame.phase === 'done') return frame.why
  const checked = frame.digits.map(d => d.digit).join(', ')
  const check = frame.compare ? ` Deciding check: ${frame.compare.left.label} = ${frame.compare.left.value}. ${frame.compare.verdict}` : ''
  return `Digits checked for ${frame.n}: ${checked}.${check} ${frame.why} Kept so far: ${listText(frame.result)}.`
}

function beatsFor(frames, title, extra = {}) {
  const shown = frames.slice(0, MAX_BEATS)
  const beats = shown.map(frame => ({ title, narration: narrate(frame), frame, ...extra }))
  if (frames.length > shown.length && beats.length) {
    const last = beats[beats.length - 1]
    last.narration += ` (${frames.length - shown.length} more numbers of this kind follow the same pattern.)`
  }
  return beats
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, result } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (JSON.stringify(trace.result) !== JSON.stringify(result)) {
      throw new Error(`Edge scene ${id} expects ${JSON.stringify(result)}, solver gives ${JSON.stringify(trace.result)}`)
    }
    return beatsFor(trace.frames, title, { run: trace })
  }
  const frames = run?.frames ?? []
  const pick = test => beatsFor(frames.filter(test), title)
  switch (id) {
    case 'build-start': return pick(f => f.phase === 'start')
    case 'keep-number': return pick(f => f.phase === 'keep')
    case 'reject-zero': return pick(f => f.phase === 'reject' && hasZero(f))
    case 'reject-divisor': return pick(f => f.phase === 'reject' && !hasZero(f))
    case 'done': return pick(f => f.phase === 'done')
    // Unknown scene id: show the run (capped) so the scene is never empty.
    default: return beatsFor(frames, title)
  }
}

function DigitChips({ frame }) {
  if (!frame.digits.length) return null
  return <ol aria-label={`Digits of ${frame.n} that were checked`} style={{ display: 'flex', gap: 6, listStyle: 'none', padding: 0, margin: '8px 0' }}>
    {frame.digits.map((d, index) => <li key={index} style={{
      minWidth: 28, textAlign: 'center', padding: '4px 8px', borderRadius: 6, fontFamily: 'monospace', fontSize: 16,
      border: `2px solid ${d.divides ? '#059669' : '#dc2626'}`,
      background: d.divides ? 'rgba(5, 150, 105, 0.12)' : 'rgba(220, 38, 38, 0.12)',
    }}>{d.digit}<span style={{ display: 'block', fontSize: 11 }}>{d.divides ? 'divides' : d.digit === 0 ? 'zero' : 'fails'}</span></li>)}
  </ol>
}

function CompareLine({ compare }) {
  if (!compare) return null
  return <p role="note" style={{ fontFamily: 'monospace' }}>
    {compare.left.label} = {compare.left.value} {compare.op} {compare.right.value}: {compare.verdict}
  </p>
}

function BeatPicture({ beat }) {
  const { frame } = beat
  return <figure style={{ margin: 0 }}>
    <figcaption><strong>{frame.message}</strong></figcaption>
    {frame.phase !== 'start' && frame.phase !== 'done' && <>
      <p>Testing <output style={{ fontFamily: 'monospace', fontSize: 18 }}>{frame.n}</output></p>
      <DigitChips frame={frame} />
      <RecordStateTable label={`Digits of ${frame.n}`} columns={['digit', 'divides?']}
        rows={frame.digits.map(d => ({ digit: d.digit, 'divides?': d.divides ? 'yes' : 'no' }))} activeRow={-1} />
      <CompareLine compare={frame.compare} />
    </>}
    <p>Kept so far: <output>{listText(frame.result)}</output></p>
  </figure>
}

// Renders the beat chosen by the guided journey; falls back to listing every beat of the scene.
export default function LearningScenes({ scene, run, beat }) {
  if (beat) {
    return <section>
      <h3>{beat.title ?? sceneTitle(scene ?? {})}</h3>
      {beat.run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
      {beat.frame && <BeatPicture beat={beat} />}
      <p>{beat.narration}</p>
    </section>
  }
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  return <section>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <ol>{beats.map((item, index) => <li key={index} style={{ marginBottom: 12 }}>
      {item.frame && <BeatPicture beat={item} />}
      <p>{item.narration}</p>
    </li>)}</ol>
  </section>
}

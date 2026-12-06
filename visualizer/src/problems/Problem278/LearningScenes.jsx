// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Authored sample run, used only when the current input never reaches a scene's step.
const SAMPLE_INPUT = '12,7'
const EDGE_INPUT = '1,1'

export const SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'impl-start', title: 'Start the window' },
  { id: 'impl-probe', title: 'Probe the middle' },
  { id: 'impl-bad', title: 'Bad: keep the left half' },
  { id: 'impl-good', title: 'Good: keep the right half' },
  { id: 'impl-done', title: 'Stop with one version' },
  { id: 'chosen-strategy', title: 'Why the window halves' },
  { id: 'edge-single-version', title: 'One version' },
]

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-probe': frame => frame.phase === 'probe',
  'impl-bad': frame => frame.phase === 'bad',
  'impl-good': frame => frame.phase === 'good',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'The window starts as every version from 1 to n, because the first bad version must lie inside it.',
  'impl-probe': 'The loop runs while lo is below hi, so the window holds more than one version. The middle version splits the window, and the hidden API is asked about it.',
  'impl-bad': 'The probed version is bad, so the first bad version is that version or earlier. Setting hi to mid keeps mid inside the window.',
  'impl-good': 'The probed version is good, so the first bad version comes after it. Setting lo to mid plus one removes mid and every version before it.',
  'impl-done': 'The loop stops when lo equals hi, so the window holds one version. That version is the answer.',
}

const SCENE_TEXT = {
  'input-output': 'The input is two numbers written as "n,bad": the number of versions and the first bad version. The hidden API only says whether one version is bad, and the output is the first bad version. The solver must find it with few calls.',
  'chosen-strategy': 'Each probe halves the window, so the number of candidates drops fast. The sizes below come from the run, and they shrink toward one version. That is why about log2(n) calls are enough.',
  'edge-single-version': 'With one version there is no window to split, so the loop never runs and the API is never called. The only version, 1, is the answer.',
}

// Builds one beat per frame of a scene's step, using the frame's own message.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// Frames for a scene: the current run when it reaches the step, otherwise an authored sample.
function framesFor(scene, run) {
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (scene.id === 'edge-single-version') return { run: buildTrace(parseInput(EDGE_INPUT)), sample: true }
  if (!filter) return { run, sample: false }
  if (run.frames.some(filter)) return { run, sample: false }
  return { run: buildTrace(parseInput(SAMPLE_INPUT)), sample: true }
}

// Position of a version on the track: version v occupies the slice [(v-1)/n, v/n).
const slice = (version, n) => (version - 1) / n * 100

// A track of versions 1..n. Known good versions are on the left, known bad (implied) on the right.
function VersionTrack({ n, lo, hi, mid, probes, isBad }) {
  const windowStart = slice(lo, n)
  const windowEnd = slice(hi + 1, n)
  return <figure aria-label={`Versions 1 to ${n} with window ${lo} to ${hi}`} style={{ margin: '8px 0' }}>
    <div style={{ position: 'relative', height: 40, margin: '24px 0 22px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', overflow: 'visible' }}>
      <span title="Known good" style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: `${windowStart}%`, background: '#dbeafe', borderRadius: '6px 0 0 6px' }} />
      <span title="Search window" style={{ position: 'absolute', top: 0, bottom: 0, left: `${windowStart}%`, width: `${windowEnd - windowStart}%`, background: '#fde68a' }} />
      <span title="Known bad (implied)" style={{ position: 'absolute', top: 0, bottom: 0, left: `${windowEnd}%`, right: 0, background: '#fecaca', borderRadius: '0 6px 6px 0' }} />
      {probes.map((probe, index) => <span key={index} style={{
        position: 'absolute', top: -20, left: `${slice(probe.version, n) + 0.5 / n * 100}%`, transform: 'translateX(-50%)',
        fontSize: 11, padding: '1px 4px', borderRadius: 3, fontFamily: 'monospace',
        background: probe.isBad ? '#fca5a5' : '#bfdbfe', color: '#0f172a',
      }}>{probe.version}</span>)}
      {mid !== null && mid !== undefined && <span style={{
        position: 'absolute', bottom: -20, left: `${slice(mid, n) + 0.5 / n * 100}%`, transform: 'translateX(-50%)',
        fontSize: 11, fontWeight: 700, color: '#b45309',
      }}>mid {mid}{isBad === null || isBad === undefined ? '' : isBad ? ' is bad' : ' is good'}</span>}
    </div>
    <figcaption style={{ fontSize: 12 }}>
      <span style={{ background: '#dbeafe', padding: '0 4px' }}>known good</span>{' '}
      <span style={{ background: '#fde68a', padding: '0 4px' }}>window</span>{' '}
      <span style={{ background: '#fecaca', padding: '0 4px' }}>known bad (implied)</span>
    </figcaption>
  </figure>
}

// The lo, mid and hi pointers and the calls made so far, for the frame being shown.
function Pointers({ frame }) {
  return <p style={{ fontFamily: 'monospace', fontSize: 12 }}>
    lo {frame.lo} · mid {frame.mid ?? '—'} · hi {frame.hi} · API calls {frame.apiCalls}
  </p>
}

export default function LearningScenes({ scene, run }) {
  const { run: source, sample } = framesFor(scene, run)
  const id = scene.id
  const note = sample ? <small>Shown on an authored sample run, because this input does not reach this step.</small> : null

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = source.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <>
      {note}
      <ol>{frames.map((frame, index) => <li key={index}>
        <p>{frame.message}</p>
        <VersionTrack n={source.input.n} lo={frame.lo} hi={frame.hi} mid={frame.mid} probes={frame.probes} isBad={frame.isBad} />
        <Pointers frame={frame} />
      </li>)}</ol>
    </>
  }

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <p>For the current input, n = <output>{run.input.n}</output> and the answer is <output>{run.result}</output>.</p>
  </>

  if (id === 'chosen-strategy') {
    const sizes = source.frames.filter(frame => frame.phase === 'bad' || frame.phase === 'good')
      .map(frame => frame.hi - frame.lo + 1)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      {note}
      <ol>{[source.input.n, ...sizes].map((size, index) => <li key={index}>
        window size {size} {index === 0 ? '(all versions)' : `after probe ${index}`}
      </li>)}</ol>
    </>
  }

  if (id === 'edge-single-version') {
    const frame = source.frames.at(-1)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <VersionTrack n={source.input.n} lo={frame.lo} hi={frame.hi} mid={null} probes={[]} isBad={null} />
      <p>API calls: <output>{frame.apiCalls}</output>. Answer: <output>{source.result}</output>.</p>
    </>
  }

  return <p>{scene.title}</p>
}

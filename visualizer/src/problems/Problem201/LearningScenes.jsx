// Scenes for the guided story. Every picture is drawn from the trace frames of the same run.
import { buildTrace, parseInput } from './algorithm.js'

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-compare': frame => frame.phase === 'compare',
  'impl-shift': frame => frame.phase === 'shift',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with shift = 0 and the two ends of the range. Nothing has been shifted yet.',
  'impl-compare': 'Compare left with right. If they differ, shift both ends right. If they are equal, the loop stops.',
  'impl-shift': 'Shifting both ends right drops their lowest bit and adds one to shift.',
  'impl-done': 'Shift the shared prefix back left by shift. Those zeros fill the dropped positions.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is two integers, left and right, with 0 <= left <= right. The output is the bitwise AND of every integer from left to right, inclusive.',
  'expected-answer': 'The answer keeps only the bits that are 1 in every number of the range. A bit that is 0 in any number of the range is 0 in the answer.',
  'req-shared-prefix': 'Write both ends in binary, aligned on the right. The columns where both ends agree are the common prefix. Only the prefix can survive the AND.',
  'req-differ-cleared': 'If the ends differ in some column, the range contains a number with 0 there and a number with 1 there. The AND clears that column, and so every column below it.',
  'req-brute-too-slow': 'Checking every number in the range one by one is correct but slow when the range is large. The loop below needs only as many steps as there are bits.',
  'edge-single-value': 'When left equals right, the range holds one number. Its AND is that number, and the loop never runs.',
  'edge-cross-power': 'In 7 to 8, the range crosses a power of two. Every column differs, so nothing is shared and the answer is 0.',
  'edge-zero-start': 'When the range starts at 0, the bit at 0 is 0 in every range that contains 0. The answer is 0.',
  'edge-max-range': 'The largest allowed range has 31 bits. The same loop handles it, and the answer is 0 because the whole range crosses every bit.',
  'intuition-shift-drop': 'Each shift removes the lowest column. Once the two ends agree, all remaining columns are shared, so the loop can stop.',
  'intuition-restore': 'After the loop, the shared prefix has been shifted right by shift. Shifting it back left restores its original positions, with zeros in the dropped columns.',
  'chosen-strategy': 'Shift both ends until they are equal, then shift the shared prefix back. The loop runs at most 31 times, so this takes O(log right) time and O(1) space.',
}

const EDGE_EXAMPLES = [
  { sceneId: 'edge-single-value', label: 'One value: 7 to 7', input: [7, 7] },
  { sceneId: 'edge-cross-power', label: 'Crosses a power of two: 7 to 8', input: [7, 8] },
  { sceneId: 'edge-zero-start', label: 'Starts at zero: 0 to 1', input: [0, 1] },
  { sceneId: 'edge-max-range', label: 'Largest range: 0 to 2^31 - 1', input: [0, 2 ** 31 - 1] },
]

const traceOf = input => buildTrace(parseInput(JSON.stringify(input)))

// Uses the run the learner chose. If that run has no frame of the wanted kind, uses an authored sample run.
function pickFrame(run, test, fallbackInput) {
  const own = run.frames.find(test)
  if (own) return own
  return traceOf(fallbackInput).frames.find(test)
}

// Left and right in binary, aligned on the right. Columns where the ends differ are highlighted.
function BitRows({ left, right, width }) {
  const a = left.toString(2).padStart(width, '0')
  const b = right.toString(2).padStart(width, '0')
  const cellStyle = differs => ({
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 20, height: 26,
    fontFamily: 'monospace', fontWeight: differs ? 700 : 400, borderRadius: 4, border: '1px solid var(--border)',
    background: differs ? 'var(--primary)' : 'var(--surface)', color: differs ? 'var(--on-primary, #fff)' : 'var(--text)',
  })
  const row = (label, bits) => <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
    <span style={{ width: 44, fontSize: '0.85em' }}>{label}</span>
    <span style={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
      {[...bits].map((bit, i) => <span key={i} style={cellStyle(a[i] !== b[i])}>{bit}</span>)}
    </span>
  </div>
  return <figure aria-label={`Bits of ${left} and ${right}`} style={{ margin: '8px 0' }}>
    {row('left', a)}
    {row('right', b)}
    <figcaption style={{ fontSize: '0.85em' }}>Highlighted columns: the ends differ here, so this bit is cleared by the AND.</figcaption>
  </figure>
}

function Metrics({ frame }) {
  return <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 6, margin: '8px 0' }}>
    {[['shift', frame.shift], ['left', frame.left], ['right', frame.right], ['equal?', frame.left === frame.right ? 'yes' : 'no']].map(([k, v]) =>
      <div key={k} style={{ border: '1px solid var(--border)', borderRadius: 6, padding: 6, textAlign: 'center' }}>
        <dt style={{ fontSize: '0.8em' }}>{k}</dt><dd style={{ margin: 0, fontWeight: 700 }}>{v}</dd>
      </div>)}
  </dl>
}

function Outcome({ run }) {
  const [left, right] = run.input
  return <>
    <p>Range:<output>[{left}, {right}]</output></p>
    <p>Result for the current input: <output>{run.result}</output></p>
  </>
}

function SharedPrefix({ run }) {
  const frame = pickFrame(run, f => f.phase === 'init', [5, 7])
  return <>
    <BitRows left={frame.left} right={frame.right} width={frame.width} />
    <p>The columns that are not highlighted are the shared prefix. Only they can be 1 in the answer.</p>
  </>
}

function DifferCleared({ run }) {
  const frame = pickFrame(run, f => f.phase === 'compare' && f.left !== f.right, [5, 7])
  return <>
    <BitRows left={frame.left} right={frame.right} width={frame.width} />
    <p>The highest highlighted column marks the boundary. That column and every column below it are cleared.</p>
  </>
}

function BruteCost({ run }) {
  const [left, right] = run.input
  const count = right - left + 1
  const steps = run.frames.filter(f => f.phase === 'shift').length
  return <>
    <p>Checking one by one would visit <output>{count.toLocaleString('en-US')}</output> numbers for this range.</p>
    <p>The shift loop took <output>{steps}</output> step{steps === 1 ? '' : 's'} for the same range.</p>
  </>
}

function EdgeExample({ scene }) {
  const example = EDGE_EXAMPLES.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = traceOf(example.input)
  const first = sample.frames[0]
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <BitRows left={first.left} right={first.right} width={first.width} />
    <p>Result for this example: <output>{sample.result}</output></p>
  </section>
}

function ImplementationFrame({ frame }) {
  return <li>
    <p>{frame.message}</p>
    <BitRows left={frame.left} right={frame.right} width={frame.width} />
    <Metrics frame={frame} />
  </li>
}

function RestoreView({ run }) {
  const frame = run.frames.at(-1)
  return <>
    <Metrics frame={frame} />
    <p>Shared prefix <output>{frame.left}</output> shifted left by <output>{frame.shift}</output> gives <output>{run.result}</output>.</p>
  </>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <ImplementationFrame key={index} frame={frame} />)}</ol>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-shared-prefix') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SharedPrefix run={run} />
  </>

  if (id === 'req-differ-cleared') return <>
    <p>{SCENE_TEXT[id]}</p>
    <DifferCleared run={run} />
  </>

  if (id === 'req-brute-too-slow') return <>
    <p>{SCENE_TEXT[id]}</p>
    <BruteCost run={run} />
  </>

  if (id === 'intuition-shift-drop') {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS['impl-shift'])
    return <>
      <p>{SCENE_TEXT[id]}</p>
      {frames.length ? <ol>{frames.map((frame, index) => <ImplementationFrame key={index} frame={frame} />)}</ol>
        : <p>This range has equal ends from the start, so no shift happens.</p>}
    </>
  }

  if (id === 'intuition-restore') return <>
    <p>{SCENE_TEXT[id]}</p>
    <RestoreView run={run} />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <RestoreView run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}

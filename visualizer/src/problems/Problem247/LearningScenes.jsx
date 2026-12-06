// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, PAIRS } from './algorithm.js'

export const SCENE_TEXT = {
  'input-output': 'The input is one whole number n, from 1 to 14 in the official range. The output is every n-digit number that looks the same after it is turned through 180 degrees. Each number is returned as a string, in a list.',
  'expected-answer': 'A number qualifies when its digits, read from the outside in, pair up so that each outer digit is the turned form of its mirror digit. The answer is the complete list of such strings. For n = 1 the single digit 0 is allowed.',
  'req-mirror-pairs': 'Only five digits survive a turn: 0, 1 and 8 turn into themselves, while 6 and 9 turn into each other. A mirror pair therefore has its left digit and its right digit chosen from these five combinations. Any other digit cannot sit at a mirror position.',
  'req-no-leading-zero': 'The outermost pair decides the first digit of the number. Its left digit may not be 0 because a number of length n above 1 cannot start with 0. Inner pairs are not limited this way, since the outer digits already fix the start.',
  'req-layers': 'The number is built from the middle outward, one mirrored pair at a time. Every string in one layer is wrapped with each of the five pairs to form the next layer. After floor(n / 2) layers, the last layer is the answer.',
  'edge-one-digit': 'With n = 1 there is no pair at all, so the answer is the three centre digits 0, 1 and 8. The single digit 0 is valid here because the leading-zero rule does not apply to a one-digit number.',
  'edge-odd-centre': 'With n = 3 the number has one centre digit, so the build starts from 0, 1 and 8 instead of an empty string. Each centre then gets one pair around it. The result is a list of three-digit numbers with the same pairs as above.',
  'edge-even-start': 'With n = 4 there is no centre digit, so the build starts from an empty string. Two layers of pairs are added, and only the outer layer checks for a leading 0. The count grows by five at each layer.',
  'edge-leading-zero': 'With n = 2 the only pair that could be outermost is the pair starting with 0, and it is rejected. This is the rule that stops numbers such as 0 0 from appearing as a two-digit answer. The skipped candidate is shown so the rejection is visible.',
  'impl-start': 'The build begins with the starting layer. For odd n that layer holds the centre digits, and for even n it holds one empty string. Nothing has been wrapped yet.',
  'impl-layer': 'A new layer starts from the strings of the layer before it. Each string will be wrapped with every pair in turn. The flag on the outermost layer tells the code that the leading-zero rule applies.',
  'impl-wrap': 'Each string in the current layer is wrapped with one mirrored pair. The new string is added to the next layer, so every combination is kept. The highlighted pair is the one used for this step.',
  'impl-skip': 'The pair starts with 0 on the outermost layer, so the code moves on without adding it. Nothing is appended for this combination. The rest of the layer continues as normal.',
  'impl-done': 'Every layer has been built, so the last layer is the answer. Its length is the number of valid n-digit numbers. The list is returned unchanged.',
  'intuition-outside-in': 'Building from the middle outward means every new digit placed is a mirror partner, so the number stays symmetric at each step. The outermost layer is the only place where the first-digit rule is checked. Nothing has to be undone.',
  'alt-brute-force': 'Another method tries every string of length n, turns it, and keeps only the strings that match. That checks five to the power of n strings in total. The layer method builds only five to the power of floor(n / 2), so it does far less work.',
  'chosen-strategy': 'The layer build creates each valid string once, and it never tests an invalid digit pattern. Its time and output grow together, so it is the method used here. The layer sizes for the current run are shown above.',
}

// Each implementation scene shows the trace frames that match one kind of decision.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-layer': frame => frame.phase === 'layer',
  'impl-wrap': frame => frame.phase === 'wrap',
  'impl-skip': frame => frame.phase === 'skip',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with the centre layer, because no pair has been placed yet.',
  'impl-layer': 'Move to the next layer and wrap each string from the layer before it.',
  'impl-wrap': 'Wrap the string with the pair shown and keep it in the next layer.',
  'impl-skip': 'Reject this candidate because it would begin with 0 on the outermost layer.',
  'impl-done': 'Return the last layer as the answer.',
}

// Small sample lengths used by the edge scenes. Each one is run through the same trace.
export const EDGE_LENGTHS = {
  'edge-one-digit': 1,
  'edge-odd-centre': 3,
  'edge-even-start': 4,
  'edge-leading-zero': 2,
}

const sampleFor = n => buildTrace(n)

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const CHIP = {
  display: 'inline-block', padding: '3px 7px', margin: 2, borderRadius: 6, fontFamily: 'monospace',
  border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
}
const HOT = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
const RESULT = { background: 'var(--surface)', border: '1px solid #16a34a', color: 'var(--text)' }

// A row of strings. The highlighted string, if any, is drawn in the accent colour.
function Chips({ items, label, hot = null, empty = 'nothing yet', tone = null }) {
  if (!items?.length) return <p><em>{empty}</em></p>
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', margin: '6px 0' }}>
    {items.map((item, index) => <span key={`${index}-${item}`} style={{ ...CHIP, ...(tone === 'result' ? RESULT : {}), ...(hot === item ? HOT : {}) }}>
      {item === '' ? '(empty)' : item}
    </span>)}
  </div>
}

// The five mirror pairs. Each pair is marked as used when the run places it.
function PairTable({ used = new Set() }) {
  return <div aria-label="Mirror pairs" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, margin: '8px 0' }}>
    {PAIRS.map(([a, b]) => <span key={`${a}${b}`} style={{ ...CHIP, fontSize: 16, ...(used.has(`${a}${b}`) ? HOT : {}) }}>
      {a} with {b}
    </span>)}
  </div>
}

// Counts how many strings each layer holds, from the frames of the run.
function layerSizes(run) {
  const sizes = run.frames.filter(frame => frame.phase === 'layer').map(frame => frame.layer.length)
  return [...sizes, run.result.length]
}

function LayerCounts({ run }) {
  const sizes = layerSizes(run)
  return <ol aria-label="Strings per layer" style={{ margin: '6px 0', paddingLeft: 20 }}>
    <li>Start: {sizes[0]} string{sizes[0] === 1 ? '' : 's'}</li>
    {sizes.slice(1).map((size, index) => <li key={index}>
      After layer {index + 1}: {size} string{size === 1 ? '' : 's'}{index + 2 === sizes.length ? ' (answer)' : ''}
    </li>)}
  </ol>
}

// Draws one trace frame: the layer it reads, the pair placed around one string, and the layer built so far.
function FrameView({ frame, run }) {
  const pair = frame.candidate ? [frame.candidate[0], frame.candidate[frame.candidate.length - 1]] : null
  const inner = frame.candidate ? frame.candidate.slice(1, -1) : null
  const used = pair ? new Set([`${pair[0]}${pair[1]}`]) : new Set()
  return <section aria-label="Trace step">
    <p><strong>Layer {frame.k} of {frame.half}</strong>{frame.k === frame.half && frame.half > 0 ? ' (outermost: no leading 0)' : ''}</p>
    <p>Layer read in this step:</p>
    <Chips items={frame.layer} label="Layer read" empty="no strings in this layer" hot={inner} />
    {pair && <div aria-label="Pair placed" style={{ display: 'flex', alignItems: 'center', gap: 6, margin: '8px 0' }}>
      <span style={{ ...CHIP, fontSize: 18, ...HOT }}>{pair[0]}</span>
      <span style={{ ...CHIP, fontSize: 14 }}>{inner === '' ? 'empty' : inner}</span>
      <span style={{ ...CHIP, fontSize: 18, ...HOT }}>{pair[1]}</span>
      <span>= {frame.candidate}{frame.skipped ? ' (rejected)' : ''}</span>
    </div>}
    <PairTable used={used} />
    <p>Built so far ({frame.next.length}):</p>
    <Chips items={frame.next} label="Built so far" hot={frame.skipped ? null : frame.candidate} />
    {frame.result && <>
      <p>Answer ({frame.result.length}):</p>
      <Chips items={frame.result} label="Answer" tone="result" />
    </>}
    <p role="status">{frame.message}</p>
  </section>
}

// Every frame of the matching kind, one after another. Used when the walkthrough does not pass one beat.
function FrameList({ run, frames }) {
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol style={{ paddingLeft: 0, listStyle: 'none' }}>{frames.map((frame, index) => <li key={index} style={{ borderTop: index ? '1px solid var(--border)' : 'none', padding: '6px 0' }}>
    <FrameView frame={frame} run={run} />
  </li>)}</ol>
}

function EdgeExample({ scene }) {
  const n = EDGE_LENGTHS[scene.id]
  if (!n) return null
  const sample = sampleFor(n)
  return <section aria-label="Edge example">
    <p><strong>Sample length n = {n}</strong></p>
    <Chips items={sample.result} label="Sample answer" tone="result" />
  </section>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    if (beat?.frame) return <FrameView frame={beat.frame} run={run} />
    return <FrameList run={run} frames={run.frames.filter(IMPLEMENTATION_FILTERS[id])} />
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <p>Length n = <output>{run.input}</output>, with <output>{run.result.length}</output> answer(s).</p>
    <Chips items={run.result} label="Answer" tone="result" />
  </>

  if (id === 'req-mirror-pairs') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PairTable />
  </>

  if (id === 'req-no-leading-zero') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FrameList run={sampleFor(2)} frames={sampleFor(2).frames.filter(frame => frame.phase === 'skip')} />
  </>

  if (id === 'req-layers' || id === 'intuition-outside-in' || id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <LayerCounts run={run} />
  </>

  if (id === 'alt-brute-force') return <>
    <p>{SCENE_TEXT[id]}</p>
    <p>For length {run.input}: <output>{5 ** run.input}</output> strings checked, against <output>{5 ** Math.floor(run.input / 2)}</output> layer combinations.</p>
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}

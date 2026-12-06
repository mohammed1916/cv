// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const MASK = 0x55555555

// Scene order for this problem. The storyGuide has no guidedTutorial stages, so the IDs live here.
export const SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'req-power-of-two', title: 'One set bit: n AND (n - 1)' },
  { id: 'req-even-index', title: 'Even index: mask 0x55555555' },
  { id: 'impl-positive', title: 'Check: n is positive' },
  { id: 'impl-one-bit', title: 'Check: exactly one bit' },
  { id: 'impl-even', title: 'Check: bit at an even index' },
  { id: 'impl-verdict', title: 'Verdict' },
]

const SCENE_TEXT = {
  'input-output': 'The input is one 32-bit signed integer n. The output is True when n is a power of four and False otherwise. Values such as 0 and negative numbers are always False.',
  'req-power-of-two': 'A power of two has exactly one bit set in binary. Subtracting 1 flips that bit and every bit below it, so n AND (n - 1) is zero only when n has a single set bit. Here 64 passes and 40 fails.',
  'req-even-index': 'Powers of two can sit at any bit position, but a power of four only uses even positions: 1 is bit 0, 4 is bit 2, 16 is bit 4. The mask 0x55555555 has ones exactly at those even positions. Here 32 is a power of two at bit 5, so it fails the mask check, while 64 at bit 6 passes.',
  'impl-positive': 'The first check rejects zero and negative numbers, because no power of four is at most zero. If n is positive, the bit checks run.',
  'impl-one-bit': 'Clearing the lowest set bit with n AND (n - 1) leaves zero only for a single set bit. A non-zero result means the number is not a power of two, so the answer is False.',
  'impl-even': 'AND with 0x55555555 keeps only the even-index bits. A non-zero result means the single set bit sits at an even index, so the number is a power of four.',
  'impl-verdict': 'The last check decides the answer. Each earlier failure returns False immediately, so the final verdict is taken from the frame that ends the function.',
}

const IMPLEMENTATION_FILTERS = {
  'impl-positive': frame => frame.phase === 'check-positive',
  'impl-one-bit': frame => frame.phase === 'check-pot',
  'impl-even': frame => frame.phase === 'check-even',
  'impl-verdict': frame => frame.phase === 'result',
}

const IMPLEMENTATION_TEXT = {
  'impl-positive': 'This check compares n with zero.',
  'impl-one-bit': 'This check looks at n AND (n - 1).',
  'impl-even': 'This check looks at n AND 0x55555555.',
  'impl-verdict': 'This frame gives the verdict.',
}

// A 1024 run (a power of four) is the fallback when the current input never reaches a step.
const SAMPLE_INPUT = '1024'

const bits32 = value => (value >>> 0).toString(2).padStart(32, '0')

const BIT_BASE = { fontFamily: 'monospace', fontSize: 11, textAlign: 'center', padding: '2px 0', borderRadius: 2, border: '1px solid transparent' }
const BIT_STATE = {
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  on: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  even: { background: 'var(--surface)', color: 'var(--text)', borderColor: 'var(--primary)', borderStyle: 'dashed' },
  hit: { background: '#22c55e', color: '#0f172a', fontWeight: 700 },
}

// One row of 32 bits, most significant first. Column c is bit 31 - c.
// highlight(position, isOne) returns a key of BIT_STATE.
function BitRow({ label, bits, highlight = () => 'plain' }) {
  return <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '4px 0', flexWrap: 'wrap' }}>
    <span style={{ minWidth: 150, fontFamily: 'monospace', fontSize: '0.85em' }}>{label}</span>
    <div aria-label={label} style={{ display: 'grid', gridTemplateColumns: 'repeat(32, minmax(10px, 1fr))', gap: 1, minWidth: 320 }}>
      {[...bits].map((bit, column) => {
        const position = 31 - column
        const state = highlight(position, bit === '1')
        return <span key={column} title={`bit ${position}`} style={{ ...BIT_BASE, ...BIT_STATE[state] }}>{bit}</span>
      })}
    </div>
  </div>
}

// Draws n, n - 1 and their AND, the one-bit check.
function ClearLowestBit({ n }) {
  const lower = n - 1
  const result = (n & lower) >>> 0
  return <>
    <BitRow label={`n = ${n}`} bits={bits32(n)} highlight={(_, isOne) => (isOne ? 'on' : 'plain')} />
    <BitRow label={`n - 1 = ${lower}`} bits={bits32(lower)} highlight={(_, isOne) => (isOne ? 'on' : 'plain')} />
    <BitRow label={`AND = ${result}`} bits={bits32(result)} highlight={(_, isOne) => (isOne ? 'hit' : 'plain')} />
    <p>{result === 0 ? 'The AND is zero, so exactly one bit is set.' : 'The AND is not zero, so more than one bit is set.'}</p>
  </>
}

// Draws n, the even-index mask and their AND, the even-position check.
function EvenIndexCheck({ n }) {
  const result = (n & MASK) >>> 0
  const isEvenPosition = position => position % 2 === 0
  return <>
    <BitRow label={`n = ${n}`} bits={bits32(n)} highlight={(position, isOne) => (isOne ? (isEvenPosition(position) ? 'hit' : 'on') : 'plain')} />
    <BitRow label="mask 0x55555555" bits={bits32(MASK)} highlight={(position, isOne) => (isOne ? 'even' : 'plain')} />
    <BitRow label={`AND = ${result}`} bits={bits32(result)} highlight={(_, isOne) => (isOne ? 'hit' : 'plain')} />
    <p>{result !== 0 ? 'The AND is not zero, so the set bit is at an even index.' : 'The AND is zero, so the set bit is at an odd index.'}</p>
  </>
}

// Shows the frames of one step, with the bit rows the step's check reads.
function StepFrames({ frames, kind }) {
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    {kind === 'one-bit' && frame.andResult !== null && frame.andResult !== undefined
      && <ClearLowestBit n={frame.n} />}
    {kind === 'even' && frame.andResult !== null && frame.andResult !== undefined
      && <EvenIndexCheck n={frame.n} />}
    {kind === 'positive' && frame.compare && <p>{frame.compare.left.label} {frame.compare.op} {frame.compare.right.label}: {frame.compare.verdict}</p>}
    {kind === 'verdict' && <p><output>{frame.verdict === true ? 'True' : 'False'}</output></p>}
  </li>)}</ol>
}

// Returns the frames for an implementation scene, or a sample run when the current input does not reach it.
function framesFor(run, sceneId) {
  const filter = IMPLEMENTATION_FILTERS[sceneId]
  const own = run.frames.filter(filter)
  if (own.length) return { frames: own, usedSample: false }
  const sample = buildTrace(parseInput(SAMPLE_INPUT))
  return { frames: sample.frames.filter(filter), usedSample: true }
}

const KIND = {
  'impl-positive': 'positive',
  'impl-one-bit': 'one-bit',
  'impl-even': 'even',
  'impl-verdict': 'verdict',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    if (!frames.length) return [{ title: scene.title, narration: `This step does not run for ${run.input}. The walkthrough shows it with ${SAMPLE_INPUT} instead.` }]
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const { frames, usedSample } = framesFor(run, id)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      {usedSample && <p><em>This step does not run for {run.input}, so the picture uses {SAMPLE_INPUT}.</em></p>}
      <StepFrames frames={frames} kind={KIND[id]} />
    </>
  }

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <p>Result for the current input {run.input}: <output>{run.result ? 'True' : 'False'}</output></p>
  </>

  if (id === 'req-power-of-two') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ClearLowestBit n={64} />
    <ClearLowestBit n={40} />
  </>

  if (id === 'req-even-index') return <>
    <p>{SCENE_TEXT[id]}</p>
    <EvenIndexCheck n={32} />
    <EvenIndexCheck n={64} />
  </>

  return <p>{SCENE_TEXT[id] ?? ''}</p>
}

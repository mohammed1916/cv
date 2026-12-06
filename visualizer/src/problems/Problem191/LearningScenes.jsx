// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const toBits = value => (value >>> 0).toString(2).padStart(32, '0')

// Authored edge inputs. Each one is tied to an edge scene so the scene can show it.
export const edgeExamples = [
  { sceneId: 'edge-zero', label: 'Zero has no set bits', input: '0' },
  { sceneId: 'edge-top-bit', label: 'Only the top bit is set', input: '2147483648' },
  { sceneId: 'edge-all-bits', label: 'All 32 bits are set', input: '4294967295' },
]

// Implementation scenes show the trace frames that match one kind of decision.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-clear': frame => frame.phase === 'clear',
  'impl-count': frame => frame.phase === 'count',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with count at 0 and the full value of n. Nothing has been cleared yet.',
  'impl-clear': 'The loop body runs while n is not zero. n AND (n - 1) removes the lowest set bit, and the highlighted position is the one that was cleared.',
  'impl-count': 'Each clear removes exactly one set bit, so count goes up by one.',
  'impl-done': 'The loop ends when n is zero. No set bits are left, so count is the answer.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is an unsigned 32-bit integer n. The output is how many bits in its binary form are 1. Leading zeros are not counted, and they are not needed because every bit position is either 0 or 1.',
  'expected-answer': 'The answer is the number of set bits. Each pass of the loop removes one set bit, so the number of passes until n is zero is the answer.',
  'req-clear-lowest': 'The lowest set bit is the rightmost 1. Subtracting 1 turns that bit into 0 and sets every bit below it to 1. Doing AND with the original keeps only the bits above it, so the lowest set bit is gone and nothing else changes.',
  'intuition-n-minus-one': 'Take 12, which is 1100 in binary. Subtracting 1 gives 1011. AND keeps only the bits that are 1 in both numbers, which is 1000. The lowest 1 has been cleared and the other 1 is still there.',
  'impl-start': IMPLEMENTATION_TEXT['impl-start'],
  'impl-clear': IMPLEMENTATION_TEXT['impl-clear'],
  'impl-count': IMPLEMENTATION_TEXT['impl-count'],
  'impl-done': IMPLEMENTATION_TEXT['impl-done'],
  'edge-zero': 'Zero has no set bits, so the while test n not equal to zero is false on the first check. The loop never runs and count stays 0.',
  'edge-top-bit': 'Only the top bit (position 31) is set. One clear removes it and n becomes zero, so the count is 1. This checks that the highest position is handled.',
  'edge-all-bits': 'Every one of the 32 bits is set. Each clear removes the lowest remaining 1, so the loop runs exactly 32 times. This is the largest possible count.',
  'alt-check-each-bit': 'Another method tests each of the 32 bit positions with a shift and an AND. It also works, but it always does 32 checks, even when n has only a few set bits. The clear-lowest method stops as soon as n is zero.',
  'chosen-strategy': 'The chosen method clears the lowest set bit each time and stops at zero. It runs once per set bit, so the time is O(k), where k is at most 32, and it uses O(1) space.',
}

const CELL = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', height: 24, fontFamily: 'monospace', fontSize: 11, border: '1px solid var(--border)', borderRadius: 3, background: 'var(--surface)', color: 'var(--text)' }
const ONE = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
const CLEARED = { background: '#fecaca', color: '#991b1b', textDecoration: 'line-through', outline: '2px solid #ef4444' }

// 32 bit cells, position 31 on the left and position 0 on the right.
function BitRow({ label, value, clearedPosition = -1 }) {
  const bits = toBits(value).split('')
  return <div aria-label={label} style={{ margin: '6px 0' }}>
    <small>{label}</small>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(32, minmax(0, 1fr))', gap: 2, marginTop: 2 }}>
      {bits.map((bit, index) => {
        const position = 31 - index
        const style = position === clearedPosition ? CLEARED : bit === '1' ? ONE : null
        return <span key={position} style={{ ...CELL, ...style }}>{bit}</span>
      })}
    </div>
  </div>
}

// The 12 example from the narration, worked out bit by bit with the same operations as the code.
function NMinusOne() {
  const n = 12
  const minusOne = n - 1
  const result = n & minusOne
  const small = value => value.toString(2).padStart(4, '0').split('').map((bit, i) => <span key={i} style={{ ...CELL, width: 24, ...(bit === '1' ? ONE : null) }}>{bit}</span>)
  return <figure aria-label="Worked example 12 AND 11" style={{ margin: '8px 0' }}>
    <div style={{ display: 'grid', gridTemplateColumns: 'auto repeat(4, 24px)', gap: 3, alignItems: 'center' }}>
      <span>n = {n}</span>{small(n)}
      <span>n - 1 = {minusOne}</span>{small(minusOne)}
      <span>AND</span>{small(result)}
    </div>
    <figcaption>{n} AND {minusOne} = {result}. The lowest 1 is gone, and {result} still has one set bit.</figcaption>
  </figure>
}

// Shows the bits of one run, with the input and the count it produces.
function Outcome({ run }) {
  return <>
    <BitRow label="n in binary" value={run.input} />
    <p>Set bits counted: <output>{run.result}</output></p>
  </>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = traceFor(example.input)
  const clears = sample.frames.filter(frame => frame.phase === 'clear').length
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <BitRow label={`n = ${sample.input}`} value={sample.input} />
    <p>The loop runs <output>{clears}</output> time(s), and the count is <output>{sample.result}</output>.</p>
  </section>
}

// Current frame of the run for an implementation scene, shown with the bits it changes.
function ImplementationFrames({ id, run }) {
  const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    {frame.phase === 'clear' && <>
      <BitRow label="n before" value={frame.before} clearedPosition={frame.cleared} />
      <BitRow label="n after n AND (n - 1)" value={frame.n} />
    </>}
    {frame.phase !== 'clear' && <BitRow label="n" value={frame.n} />}
    <p>count = <output>{frame.count}</output></p>
  </li>)}</ol>
}

export default function LearningScenes({ scene, run }) {
  if (!run) return null
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) return <ImplementationFrames id={id} run={run} />

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer' || id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-clear-lowest') return <>
    <p>{SCENE_TEXT[id]}</p>
    <NMinusOne />
  </>

  if (id === 'intuition-n-minus-one') return <>
    <p>{SCENE_TEXT[id]}</p>
    <NMinusOne />
  </>

  return <p>{SCENE_TEXT[id] ?? ''}</p>
}

export function traceFor(input) {
  return buildTrace(parseInput(String(input)))
}

// Narration beats for each scene. Implementation scenes get one beat per matching frame of the run.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

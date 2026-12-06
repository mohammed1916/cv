// Guided-learning scenes for Problem 331. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const SCENE_TEXT = {
  'input-output': 'The input is one string of comma-separated tokens. Each token is a value from 0 to 100 or a "#" that marks an empty child. The output is true only when the listing describes exactly one complete binary tree.',
  'expected-answer': 'The answer is true when every token finds a place to go and no place is left over at the end. Any token that arrives with no open place, or any place left open at the end, makes the answer false.',
  'req-open-slots': 'Think of the listing as a queue of open places. The tree starts with one place for the root. Each token occupies one place. A value creates two new places for its children, and a "#" creates none.',
  'impl-start': 'Start with one open slot for the root. Nothing has been read yet, so the count is 1.',
  'impl-fill': 'Each token takes one open slot first, so the count drops by one before anything else is decided.',
  'impl-null': 'A "#" marks an empty child. It uses its slot and creates no new slots, so the count stays where it is.',
  'impl-node': 'A value token creates two child slots, one for the left child and one for the right child. The count goes up by two.',
  'impl-invalid': 'If the count drops below zero, the current token had no place to go. The listing cannot describe one tree, so the function returns false at once.',
  'impl-done': 'After the last token, the count must be exactly zero. Any remaining slot is a child position the listing never filled.',
  'edge-single-null': 'A single "#" is a tree with no nodes. It uses the one root slot and creates none, so it ends at zero and is valid.',
  'edge-early-stop': 'In 4,#,#,#, the first value opens two slots. The first two "#" tokens use them up, and the third "#" finds nothing. The loop stops there with a negative count.',
  'edge-leftover': 'In 1,2,#,#, every token finds a slot, but the count ends at 1. One child position was never filled, so the listing is invalid even though no token failed.',
  'chosen-strategy': 'Counting open slots makes one pass over the tokens with O(n) time and O(n) space for the token list. It never builds the tree, which is all the question needs.',
}

const EDGE_EXAMPLES = [
  { sceneId: 'edge-single-null', label: 'A single null token', text: '#' },
  { sceneId: 'edge-early-stop', label: 'Too many null tokens', text: '4,#,#,#' },
  { sceneId: 'edge-leftover', label: 'Slots left open at the end', text: '1,2,#,#' },
]

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-fill': frame => frame.phase === 'consume',
  'impl-null': frame => frame.phase === 'null',
  'impl-node': frame => frame.phase === 'node',
  'impl-invalid': frame => frame.phase === 'invalid',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with one open slot for the root.',
  'impl-fill': 'Take one slot for this token.',
  'impl-null': 'The token is "#", so it opens no slots.',
  'impl-node': 'The token is a value, so it opens two child slots.',
  'impl-invalid': 'The count is negative, so the answer is false.',
  'impl-done': 'Check whether the count is exactly zero.',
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

// Shared helper for scenes that need a trace of their own, such as the edge examples.
function traceFor(text) {
  return buildTrace(parseInput(text))
}

const CELL = {
  base: { fontFamily: 'monospace', padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)', minWidth: 28, textAlign: 'center' },
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  active: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  bad: { background: '#f87171', color: '#fff', fontWeight: 700 },
  past: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.55 },
  null: { color: '#b45309' },
}

// The token strip: the active token is highlighted, earlier tokens are faded, and "#" tokens are coloured apart.
function TokenStrip({ tokens, activeIndex = -1, failed = false }) {
  return <div aria-label="Token sequence" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {tokens.map((token, index) => {
      const state = index === activeIndex ? (failed ? 'bad' : 'active') : activeIndex >= 0 && index < activeIndex ? 'past' : 'kept'
      return <span key={index} style={{ ...CELL.base, ...CELL[state], ...(token === '#' && state === 'kept' ? CELL.null : null) }}>{token}</span>
    })}
  </div>
}

// Open slots as boxes. Large counts are written as a number so the picture stays readable.
function SlotBoxes({ count }) {
  if (count < 0) return <p><strong>slots = {count}</strong>: a token needed a slot that was not there.</p>
  if (count === 0) return <p><strong>slots = 0</strong>: no open places remain.</p>
  const shown = Math.min(count, 16)
  return <div aria-label={`Open slots: ${count}`} style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap', margin: '8px 0' }}>
    <strong>slots = {count}</strong>
    {Array.from({ length: shown }).map((_, index) => <span key={index} style={{ width: 20, height: 20, borderRadius: 4, border: '2px dashed #38bdf8', background: 'rgba(56,189,248,.12)' }} />)}
    {count > shown && <span>+{count - shown} more</span>}
  </div>
}

// The count before and after the token that is being read.
function CountChange({ frame }) {
  return <p>{frame.message}</p>
}

function Outcome({ run }) {
  const failIndex = run.frames.findIndex(frame => frame.phase === 'invalid')
  return <>
    <TokenStrip tokens={run.input.tokens} activeIndex={failIndex} failed={failIndex >= 0} />
    <p>Result for the current input: <output>{run.result ? 'true' : 'false'}</output></p>
  </>
}

function OpenSlotsIntro() {
  const tokens = ['1', '#', '#']
  const { frames } = traceFor('1,#,#')
  const counts = frames.filter(frame => frame.phase !== 'init').map(frame => frame.slots)
  return <>
    <TokenStrip tokens={tokens} />
    <p>In this small listing the count goes {[1, ...counts].join(', ')}, and it ends at zero, so the listing is valid.</p>
  </>
}

function EdgeExample({ scene }) {
  const example = EDGE_EXAMPLES.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = traceFor(example.text)
  const tokens = sample.input.tokens
  const failIndex = sample.frames.findIndex(frame => frame.phase === 'invalid')
  const last = sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <TokenStrip tokens={tokens} activeIndex={failIndex >= 0 ? failIndex : tokens.length - 1} failed={failIndex >= 0} />
    <SlotBoxes count={last.slots} />
    <p>Result for this example: <output>{sample.result ? 'true' : 'false'}</output></p>
  </section>
}

// The implementation scenes show one frame per matching decision, each with its token and count.
function ImplementationFrames({ run, id }) {
  const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <TokenStrip tokens={run.input.tokens} activeIndex={frame.tokenIndex} failed={frame.phase === 'invalid'} />
    <SlotBoxes count={frame.slots} />
    <CountChange frame={frame} />
  </li>)}</ol>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) return <ImplementationFrames run={run} id={id} />

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-open-slots') return <>
    <p>{SCENE_TEXT[id]}</p>
    <OpenSlotsIntro />
  </>

  if (SCENE_TEXT[id]) return <p>{SCENE_TEXT[id]}</p>

  return null
}

// Guided-story scenes for Largest Number. Every picture is drawn from frames of the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Authored inputs for the edge scenes. They are our own examples, not statement examples.
const TIE_INPUT = [7, 71, 70]
const ZERO_INPUT = [0, 0, 0]

const TEXT = {
  'input-output': 'The input is a list of non-negative integers. The output is one number, made by writing the numbers next to each other in some order. The order should make that number as large as possible.',
  'intuition-text-forms': 'Numbers are glued together as text, not added as values. Turning each number into text lets us place one after another and read the result digit by digit.',
  'intuition-compare-glued': 'Ordinary numeric order can mislead. For 9 and 34, 34 is the bigger number, yet "934" beats "349" as a glued result, so 9 must come first. The rule is to compare a+b against b+a.',
  'req-compare-rule': 'Two numbers a and b are compared by the two glued results a+b and b+a. Whichever order gives the larger text goes first. Equal glued results mean either order works.',
  'alt-numeric-sort': 'Sorting by plain numeric value is the first idea that comes to mind, but it is wrong for pairs such as 9 and 34. A comparison that looks at the glued result fixes this.',
  'edge-ties-tie-break': 'With 7, 71 and 70, the choice between 71 and 7 depends on the glued results "717" and "771". Checking every pair in this way gives the largest result, and the same check works for any count.',
  'edge-all-zero': 'If every number is zero, gluing them gives a string of zeros such as "000". The answer must be the single number "0", not a string of zeros.',
  'chosen-strategy': 'An insertion sort with the a+b versus b+a comparison places each number into the sorted prefix. It takes O(n^2) comparisons, and each comparison builds two strings, so it is simple to follow and fast enough for the stated limits.',
}

// Scene ids used by this story. Frame scenes show the trace frames that match one part of the code.
const FRAME_FILTERS = {
  'impl-text-forms': frame => frame.phase === 'init',
  'impl-compare': frame => frame.phase === 'compare' && frame.compare,
  'impl-move-and-insert': frame => frame.phase === 'shift' || frame.phase === 'insert',
  'impl-join': frame => frame.phase === 'join' || frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-text-forms': 'Each number becomes text. The order is not decided yet.',
  'impl-compare': 'The key is compared with its left neighbour by gluing both ways.',
  'impl-move-and-insert': 'When the neighbour loses, it moves one slot right. The key goes into the first free slot.',
  'impl-join': 'Joining the ordered text gives the answer.',
}

const edgeExamples = {
  'edge-ties-tie-break': TIE_INPUT,
  'edge-all-zero': ZERO_INPUT,
}

const CELL = {
  base: { fontFamily: 'monospace', padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 34 },
  sorted: { background: '#e0e7ff', color: '#0f172a' },
  neighbour: { background: '#fecdd3', color: '#0f172a', borderColor: '#be123c' },
  key: { background: '#fbbf24', color: '#0f172a', borderColor: '#b45309', fontWeight: 700 },
  gap: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45, textDecoration: 'line-through' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
}

// Draws the text forms in order. Each cell shows its position below it.
function Row({ label, cells }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {cells.map((cell, index) => <span key={index} style={{ ...CELL.base, ...CELL[cell.state] }}>
      <span>{cell.text}</span>
      <small style={{ fontSize: '0.7em' }}>{cell.caption ?? index}</small>
    </span>)}
  </div>
}

// Draws one trace frame: the current order, the key held aside, and the glued comparison when there is one.
function FrameView({ frame }) {
  const { strs, i, j, key, compare, phase } = frame
  const sortedEnd = i == null ? strs.length : i
  // After a shift, the slot at j + 1 still shows a copy of a value that moved right. Mark it as a gap.
  const gapIndex = phase === 'compare' && i != null && j != null && j + 1 < i ? j + 1 : null
  const cells = strs.map((text, index) => {
    if (index === gapIndex) return { text, state: 'gap', caption: 'gap' }
    if (phase === 'insert' && index === j) return { text, state: 'key', caption: 'key' }
    if (phase === 'shift' && index === j + 1) return { text, state: 'neighbour', caption: 'moved' }
    if (phase !== 'insert' && j != null && index === j && key != null) return { text, state: 'neighbour', caption: 'neighbour' }
    if (index < sortedEnd) return { text, state: 'sorted' }
    return { text, state: 'plain' }
  })
  return <>
    {key != null && <p>Key held aside: <output>{key}</output></p>}
    <Row label="Current order" cells={cells} />
    {compare && <p>
      {compare.left.label} gives <output>{compare.left.value}</output>, and {compare.right.label} gives <output>{compare.right.value}</output>.
      {' '}Result: <output>{compare.op}</output>. {compare.verdict}
    </p>}
    <p>{frame.why}</p>
  </>
}

// Shows the text forms of the first frame.
function TextForms({ run }) {
  const first = run.frames[0]
  return <>
    <Row label="Text forms" cells={first.strs.map(text => ({ text, state: 'plain', caption: '' }))} />
    <p>Every number is now text, so the program can join them later.</p>
  </>
}

// Two numbers in the same string order, to show the difference from plain numeric order.
function GluedExample() {
  const left = '9'
  const right = '34'
  const numericWinner = Number(right) > Number(left) ? right : left
  const gluedWinner = left + right > right + left ? left : right
  return <>
    <p>Numeric order puts <output>{numericWinner}</output> first. Glued order puts <output>{gluedWinner}</output> first, because "{left + right}" is larger than "{right + left}".</p>
  </>
}

// A run on one of the authored edge inputs, shown with its final frames.
function EdgeExample({ input }) {
  const run = buildTrace(parseInput(JSON.stringify(input)))
  return <>
    <p>Input: <output>{JSON.stringify(input)}</output></p>
    <Row label="Final order" cells={run.frames.at(-2).strs.map(text => ({ text, state: 'sorted', caption: '' }))} />
    <p>Answer: <output>{run.result}</output></p>
  </>
}

// Concept scenes have only narration, and the beat text is shown beneath them.
export function getLearningSteps({ scene, run }) {
  const text = TEXT[scene.id]
  if (text) return [{ title: scene.title, narration: text }]
  const filter = FRAME_FILTERS[scene.id]
  if (!filter || !run) return []
  return run.frames.filter(filter).map(frame => ({
    title: scene.title,
    narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
    frame,
  }))
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const frame = beat?.frame

  if (FRAME_FILTERS[id]) {
    if (!frame) return <p>This step does not run for the current input.</p>
    if (id === 'impl-text-forms') return <TextForms run={{ frames: [frame] }} />
    if (id === 'impl-compare') return <FrameView frame={frame} />
    if (id === 'impl-join') return <>
      <Row label="Ordered text" cells={frame.strs.map(text => ({ text, state: 'sorted', caption: '' }))} />
      <p>{frame.why}</p>
    </>
    return <FrameView frame={frame} />
  }

  if (id === 'intuition-compare-glued') return <><p>{TEXT[id]}</p><GluedExample /></>
  if (edgeExamples[id]) return <><p>{TEXT[id]}</p><EdgeExample input={edgeExamples[id]} /></>
  return <p>{TEXT[id] ?? scene.description ?? ''}</p>
}

// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Scene list for the guided story. Scene ids are stable; the shared wiring reads them.
export const LEARNING_SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'expected-answer', title: 'Expected answer' },
  { id: 'req-strict', title: 'Equal values are not smaller' },
  { id: 'req-right-to-left', title: 'Why scan right to left' },
  { id: 'req-compress', title: 'Compress the values to ranks' },
  { id: 'edge-single', title: 'Edge: one value' },
  { id: 'edge-equal', title: 'Edge: all values equal' },
  { id: 'edge-descending', title: 'Edge: strictly descending' },
  { id: 'edge-negatives', title: 'Edge: negative values' },
  { id: 'impl-setup', title: 'Set up the tree' },
  { id: 'impl-visit', title: 'Visit the next element' },
  { id: 'impl-rank', title: 'Find the rank' },
  { id: 'impl-query', title: 'Count the smaller values' },
  { id: 'impl-update', title: 'Insert the value' },
  { id: 'impl-done', title: 'Return the counts' },
  { id: 'chosen-strategy', title: 'Chosen strategy' },
]

// Authored inputs for the edge scenes. They are our own examples, not statement examples.
export const edgeExamples = [
  { sceneId: 'edge-single', label: 'One value', input: '{"nums":[7]}' },
  { sceneId: 'edge-equal', label: 'Three equal values', input: '{"nums":[4,4,4]}' },
  { sceneId: 'edge-descending', label: 'Strictly descending', input: '{"nums":[5,4,3,2]}' },
  { sceneId: 'edge-negatives', label: 'Mixed signs', input: '{"nums":[-3,-1,-7,0]}' },
]

// Implementation scenes show the trace frames that match one line of the pseudocode.
export const IMPLEMENTATION_FILTERS = {
  'impl-setup': frame => frame.phase === 'init' && frame.activeLine === 3,
  'impl-visit': frame => frame.phase === 'scan',
  'impl-rank': frame => frame.phase === 'rank',
  'impl-query': frame => frame.phase === 'query',
  'impl-update': frame => frame.phase === 'update',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-setup': 'Before any value is read, the tree is all zeros and the answer list is all zeros. Nothing has been counted yet.',
  'impl-visit': 'The loop takes the next element moving leftward. Every value already inserted into the tree sits to its right.',
  'impl-rank': 'The value is replaced by its rank, so the tree can compare values by position.',
  'impl-query': 'The prefix sum up to rank minus one adds the counts of all smaller ranks. Each tree node is read by removing the lowest set bit.',
  'impl-update': 'The current rank gets one more count, so values further left can count this value. Each node is raised by adding its lowest set bit.',
  'impl-done': 'Every index has been visited, so the answer list is complete.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is an object with one field nums, an array of integers. The output has the same length, and each position holds how many later values are strictly smaller than the value there.',
  'expected-answer': 'Each count looks only at positions to the right of its own index. A value is never compared with itself or with values on its left.',
  'req-strict': 'Only strictly smaller values count, so an equal value to the right does not add to the count. In [2, 2, 1], the first 2 counts only the 1, so its answer is 1.',
  'req-right-to-left': 'Scanning from the right means that, when an index is handled, every value already seen is to its right. The tree therefore holds exactly the values that matter for that index.',
  'req-compress': 'The values can be large or negative, so each distinct value is replaced by its rank among the distinct values. Ranks start at 1 for the smallest value, which keeps the tree small.',
  'edge-single': 'With one value there is nothing to its right, so its count is zero. The prefix sum below rank one is empty, and this case checks that an empty sum returns zero.',
  'edge-equal': 'When every value is equal, no value is strictly smaller than another. Every count is zero even though each value is inserted into the tree.',
  'edge-descending': 'In a strictly descending list, every value is larger than all values to its right. Each count therefore equals the number of positions after it.',
  'edge-negatives': 'Negative values are handled by the same ranking, because only their order matters. The tree never sees the raw numbers, only their ranks.',
  'chosen-strategy': 'A Fenwick tree over ranks answers a prefix count and records an insertion in O(log n) time each. Scanning right to left means one query and one insertion per index, so the total is O(n log n).',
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

export function traceFor(input) {
  return buildTrace(parseInput(input))
}

const CELL_STYLE = {
  base: { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  pair: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  top: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
}

const COUNTED_PHASES = ['query', 'update']

// The input row. Positions already answered show their count; the current position is highlighted.
function InputRow({ frame }) {
  const { nums, index, answer, phase } = frame
  return <div aria-label="Input values" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '6px 0' }}>
    {nums.map((value, j) => {
      const current = j === index
      const answered = phase === 'done' || (index !== null && (j > index || (j === index && COUNTED_PHASES.includes(phase))))
      return <span key={j} style={{ ...CELL_STYLE.base, ...(current ? CELL_STYLE.pair : CELL_STYLE.kept) }}>
        <span>{value}</span>
        <small style={{ fontSize: '0.7em' }}>{answered ? `count ${answer[j]}` : `index ${j}`}</small>
      </span>
    })}
  </div>
}

// The Fenwick tree drawn over its ranks. The nodes used by the current loop are highlighted:
// a query reads ranks r-1, then drops the lowest set bit; an update adds it to reach rank r and above.
function FenwickRow({ frame }) {
  const size = frame.ranks.length
  const r = frame.rank
  const path = new Set()
  let caption = null
  if (r !== null && frame.phase === 'query') {
    for (let p = r - 1; p > 0; p -= p & -p) path.add(p)
    caption = `The highlighted nodes add up to ${frame.query}, the number of smaller values to the right.`
  }
  if (r !== null && frame.phase === 'update') {
    for (let p = r; p <= size; p += p & -p) path.add(p)
    caption = 'The highlighted nodes each gain one, so every later query that covers this rank sees the new value.'
  }
  return <div>
    <div aria-label="Fenwick tree over ranks" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '6px 0' }}>
      {Array.from({ length: size }, (_, k) => {
        const node = k + 1
        const style = node === r ? CELL_STYLE.top : path.has(node) ? CELL_STYLE.pair : CELL_STYLE.kept
        return <span key={node} style={{ ...CELL_STYLE.base, ...style }}>
          <span>{frame.ranks[k]}</span>
          <small style={{ fontSize: '0.7em' }}>rank {node}: {frame.tree[node]}</small>
        </span>
      })}
    </div>
    {caption && <p>{caption}</p>}
  </div>
}

// One step of the loop, drawn from one frame: the input with counts so far, then the tree.
function FrameDiagram({ frame }) {
  return <li>
    <p>{frame.message}</p>
    <InputRow frame={frame} />
    <FenwickRow frame={frame} />
  </li>
}

function FrameList({ run, filter }) {
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  const shown = frames.slice(0, 8)
  return <>
    <ol>{shown.map((frame, index) => <FrameDiagram key={index} frame={frame} />)}</ol>
    {frames.length > shown.length && <p>Showing the first {shown.length} of {frames.length} times this step runs.</p>}
  </>
}

// The input values with the final counts, from the frame where the loop ends.
function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <InputRow frame={{ ...last, phase: 'done', index: null }} />
    <p>Result for the current input: <output>[{run.result.join(', ')}]</output></p>
  </>
}

// Lists the distinct values and the rank each one receives.
function RankList({ run }) {
  const first = run.frames[0]
  return <div aria-label="Ranks" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '6px 0' }}>
    {first.ranks.map((value, k) => <span key={value} style={{ ...CELL_STYLE.base, ...CELL_STYLE.kept }}>
      <span>{value}</span>
      <small style={{ fontSize: '0.7em' }}>rank {k + 1}</small>
    </span>)}
  </div>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = traceFor(example.input)
  const last = sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <InputRow frame={{ ...last, phase: 'done', index: null }} />
    <p>Result for this example: <output>[{sample.result.join(', ')}]</output></p>
  </section>
}

// Shows the equal-values rule with a small authored input, using the same frame data as the walkthrough.
function StrictExample() {
  const sample = traceFor('{"nums":[2,2,1]}')
  const last = sample.frames[sample.frames.length - 1]
  return <>
    <InputRow frame={{ ...last, phase: 'done', index: null }} />
    <p>Result: <output>[{sample.result.join(', ')}]</output>. The two 2 values each have the same rank, so neither counts the other.</p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (!run) return null

  if (IMPLEMENTATION_FILTERS[id]) return <>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
    <FrameList run={run} filter={IMPLEMENTATION_FILTERS[id]} />
  </>

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-strict') return <>
    <p>{SCENE_TEXT[id]}</p>
    <StrictExample />
  </>

  if (id === 'req-right-to-left') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FrameList run={run} filter={frame => frame.phase === 'update'} />
  </>

  if (id === 'req-compress') return <>
    <p>{SCENE_TEXT[id]}</p>
    <RankList run={run} />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}

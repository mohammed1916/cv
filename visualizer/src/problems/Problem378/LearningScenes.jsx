// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm'

const SAMPLE_INPUT = '{"matrix":[[1,4,6],[2,5,8],[3,7,9]],"k":4}'
const DUPLICATE_INPUT = '{"matrix":[[2,2,5],[2,3,6],[4,6,7]],"k":3}'
const LAST_ROW_INPUT = '{"matrix":[[1,8],[2,9]],"k":3}'
const ONE_INPUT = '{"matrix":[[5,9],[6,10]],"k":1}'

// Sample runs for scenes that need their own input. They are built from the same trace code as the main run.
const traceFor = input => buildTrace(parseInput(input))

// Authored scene text. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a square matrix and a number k. The output is the k-th smallest value among all n × n cells, counting repeats. The matrix is never modified.',
  'req-sorted': 'Every row runs from smaller to larger values, and every column does the same from top to bottom. Because of this, the smallest cell is always in the top-left corner. The rest of the order is not fixed, so we cannot read the answer directly.',
  'req-duplicates': 'Repeated values count as separate cells. In this grid the value 2 appears three times, so the third smallest cell holds 2 even though the distinct values start 2, 3, 4. Ranking is over cells, not over distinct values.',
  'intuition-frontier': 'Each column is sorted, so the smallest unseen cell in a column is its topmost unseen cell. These column frontiers are the only candidates for the next value. Keeping them in a heap lets us find the smallest one quickly.',
  'impl-init': 'Start with the top row, one frontier per column. Build a min-heap over those cells before any value is taken out.',
  'impl-pop': 'Each loop pass takes the heap top, which is the smallest frontier cell still in play. Removing it counts as one more value in sorted order.',
  'impl-push': 'The popped cell has a neighbour below it in the same column. That cell becomes the new frontier for the column, so it goes into the heap. Its value is never smaller than the one just removed.',
  'impl-skip': 'The popped cell is in the last row, so its column has nothing below it. The column leaves the heap and the loop continues with the others.',
  'impl-done': 'After k − 1 removals the heap top is the next value in sorted order. That value is the answer.',
  'edge-k-one': 'With k equal to 1 the loop does not run at all. The heap top after heapify is the smallest cell, which is the answer.',
  'edge-duplicates': 'In this grid the value 2 occupies three cells. Each copy is removed on its own pass, so the count reaches k with the repeats included.',
  'edge-last-row': 'In this grid the popped cell in row 1 has no cell below it, so its column drops out. The heap then holds only the other column, and its top is the answer.',
  'alt-flatten-sort': 'Write every cell into one list, sort it, and read entry k. This is correct and simple, but it sorts n² values and ignores the sorted structure. It takes O(n² log n) time and O(n²) space.',
  'alt-binary-search': 'Search over the value range and count how many cells are at most a guess. Each count walks the matrix in a staircase from one corner. This avoids a heap but needs a careful search over values.',
  'chosen-strategy': 'The heap uses the sorted columns directly. It removes k − 1 values and each removal costs O(log n), with at most n frontiers in the heap. The result is O(n + k log n) time and O(n) space.',
}

const TONE = {
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  heap: { background: 'var(--surface2, var(--surface))', color: 'var(--text)', fontWeight: 700, border: '2px solid var(--primary)' },
  pop: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  push: { background: 'var(--surface2, var(--surface))', color: 'var(--text)', fontWeight: 700, outline: '2px dashed var(--primary)' },
  out: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45, textDecoration: 'line-through' },
}

// Which cells are in the heap, already removed, just popped or just pushed, at one frame of the run.
function marksAt(run, frame) {
  const marks = new Map()
  const index = run.frames.indexOf(frame)
  const upto = index < 0 ? run.frames.length : index
  run.frames.slice(0, upto + 1).forEach(f => {
    if (f.phase === 'pop') marks.set(`${f.row},${f.col}`, 'out')
  })
  if (frame) {
    frame.heap.forEach(item => { if (!marks.has(`${item.row},${item.col}`)) marks.set(`${item.row},${item.col}`, 'heap') })
    if (frame.popped) marks.set(`${frame.popped.row},${frame.popped.col}`, 'pop')
    if (frame.pushed) marks.set(`${frame.pushed.row},${frame.pushed.col}`, 'push')
  }
  return marks
}

// The matrix drawn as a grid. Each cell takes its tone from the marks map.
function MatrixGrid({ matrix, marks = new Map(), label = 'Matrix' }) {
  const n = matrix.length
  return <div aria-label={label} style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, minmax(38px, 1fr))`, gap: 4, maxWidth: 360, margin: '8px 0' }}>
    {matrix.map((row, i) => row.map((value, j) => {
      const mark = marks.get(`${i},${j}`) ?? 'plain'
      const tone = mark === 'heap' ? 'heap' : mark
      return <span key={`${i},${j}`} style={{ textAlign: 'center', fontFamily: 'monospace', padding: '6px 4px', borderRadius: 6, border: '1px solid var(--border)', ...TONE[tone] }}>
        {value}
        <small style={{ display: 'block', fontSize: '0.7em' }}>{mark === 'plain' ? '' : mark === 'out' ? 'removed' : mark === 'heap' ? 'in heap' : mark === 'pop' ? 'popped' : 'pushed'}</small>
      </span>
    }))}
  </div>
}

// The heap array with the top on the left. Each entry shows its value and its matrix position.
function HeapList({ heap }) {
  if (!heap.length) return <small>heap is empty</small>
  return <div aria-label="Heap" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
    <span>Heap (top first):</span>
    {heap.map((item, index) => <span key={`${item.row}-${item.col}`} className="guided-learning__piece" style={{ fontFamily: 'monospace' }}>
      {item.value}<small> ({item.row},{item.col}){index === 0 ? ' top' : ''}</small>
    </span>)}
  </div>
}

// Shows the frame the scene is about.
function FrameView({ run, frame }) {
  if (!frame) return null
  return <>
    <MatrixGrid matrix={run.input.matrix} marks={marksAt(run, frame)} label="Matrix at this step" />
    <HeapList heap={frame.heap} />
    <p>{frame.message}</p>
    <p><small>{frame.why}</small></p>
  </>
}

// Sample-run view used by the edge and requirement scenes.
function SampleGrid({ input, marks }) {
  const sample = traceFor(input)
  return <>
    <MatrixGrid matrix={sample.input.matrix} marks={marks ?? marksAt(sample, sample.frames[sample.frames.length - 1])} label="Sample matrix" />
    <p>Result for this sample: <output>{sample.result}</output>, with k = {sample.input.k}.</p>
  </>
}

const IMPLEMENTATION_FILTERS = {
  'impl-init': frame => frame.phase === 'init',
  'impl-pop': frame => frame.phase === 'pop',
  'impl-push': frame => frame.phase === 'push',
  'impl-skip': frame => frame.phase === 'skip',
  'impl-done': frame => frame.phase === 'done',
}

const SCENE_ORDER = [
  'input-output', 'req-sorted', 'req-duplicates', 'intuition-frontier',
  'impl-init', 'impl-pop', 'impl-push', 'impl-skip', 'impl-done',
  'edge-k-one', 'edge-duplicates', 'edge-last-row',
  'alt-flatten-sort', 'alt-binary-search', 'chosen-strategy',
]

export const SCENE_IDS = SCENE_ORDER

// Walkthrough beats. Implementation scenes add one beat per matching frame of the run.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run, frame }) {
  const id = scene?.id
  if (!run && !SCENE_TEXT[id]) return null
  if (IMPLEMENTATION_FILTERS[id]) {
    if (!run) return null
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <FrameView run={run} frame={frame ?? run.frames.find(IMPLEMENTATION_FILTERS[id])} />
    </>
  }

  if (id === 'input-output' || id === 'req-sorted') return <>
    <p>{SCENE_TEXT[id]}</p>
    <MatrixGrid matrix={run?.input.matrix ?? traceFor(SAMPLE_INPUT).input.matrix} label="Sample matrix" />
  </>

  if (id === 'req-duplicates') {
    const sample = traceFor(DUPLICATE_INPUT)
    const sorted = sample.input.matrix.flat().sort((a, b) => a - b)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <MatrixGrid matrix={sample.input.matrix} label="Duplicate sample" />
      <p>All cells in order: <output>{sorted.join(', ')}</output>. Entry {sample.input.k} is <output>{sample.result}</output>.</p>
    </>
  }

  if (id === 'intuition-frontier') {
    const sample = traceFor(SAMPLE_INPUT)
    const first = sample.frames[0]
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <MatrixGrid matrix={sample.input.matrix} marks={marksAt(sample, first)} label="Starting frontiers" />
      <HeapList heap={first.heap} />
    </>
  }

  if (id === 'edge-k-one') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SampleGrid input={ONE_INPUT} />
  </>

  if (id === 'edge-duplicates') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SampleGrid input={DUPLICATE_INPUT} />
  </>

  if (id === 'edge-last-row') return <>
    <p>{SCENE_TEXT[id]}</p>
    <SampleGrid input={LAST_ROW_INPUT} />
  </>

  if (id === 'alt-flatten-sort') {
    const sorted = traceFor(SAMPLE_INPUT).input.matrix.flat().sort((a, b) => a - b)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <p>Sorted list of the sample: <output>{sorted.join(', ')}</output>. Entry 4 is {sorted[3]}.</p>
    </>
  }

  if (id === 'chosen-strategy') {
    const sample = traceFor(SAMPLE_INPUT)
    const pops = sample.frames.filter(f => f.phase === 'pop').length
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <p>On the sample run the loop removed {pops} values, which is k − 1 = {sample.input.k - 1}.</p>
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene?.title}</p>
}

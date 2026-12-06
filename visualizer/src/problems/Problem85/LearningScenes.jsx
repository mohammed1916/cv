// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// The stage plan is exported as learningStages so the shared story wiring can register these scene ids.
import { buildTrace, parseInput } from './algorithm.js'

// Stage plan for this problem. Scene ids are stable keys used by getLearningSteps and the scene component.
export const learningStages = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: [
    { id: 'input-output', title: 'Input and output' },
    { id: 'expected-answer', title: 'Expected answer' },
  ] },
  { id: 'requirements', label: 'Requirements', title: 'Understand the requirements', scenes: [
    { id: 'req-row-bottom', title: 'A row is a bottom edge' },
    { id: 'req-zero-resets', title: 'A zero resets its column' },
    { id: 'edge-single-cell', title: 'Edge: one cell' },
    { id: 'edge-all-zeros', title: 'Edge: all zeros' },
    { id: 'edge-all-ones', title: 'Edge: all ones' },
  ] },
  { id: 'intuition', label: 'Intuition', title: 'Develop intuition', scenes: [
    { id: 'intuition-heights', title: 'Heights count 1s upward' },
    { id: 'intuition-histogram', title: 'Each row is a histogram' },
    { id: 'intuition-span', title: 'A popped bar spans its neighbours' },
  ] },
  { id: 'selection', label: 'Selection', title: 'Select an approach', scenes: [
    { id: 'chosen-strategy', title: 'Chosen strategy' },
  ] },
  { id: 'implementation', label: 'Implement', title: 'Build the solution', scenes: [
    { id: 'impl-start', title: 'Start' },
    { id: 'impl-heights', title: 'Update heights' },
    { id: 'impl-sweep', title: 'Sweep the heights' },
    { id: 'impl-pop', title: 'Measure a rectangle' },
    { id: 'impl-push', title: 'Push a column' },
    { id: 'impl-row-end', title: 'Row complete' },
    { id: 'impl-done', title: 'Complete' },
  ] },
]

// Narration for every scene. Each is a short authored explanation in our own words.
const SCENE_TEXT = {
  'input-output': 'The input is a grid of 0s and 1s. The output is the area of the largest rectangle that contains only 1s.',
  'expected-answer': 'The answer is one number: the largest area of an all-1 rectangle anywhere in the grid. An all-0 grid gives 0.',
  'req-row-bottom': 'Each row, in turn, is treated as the bottom edge of the rectangles we measure. Rectangles that end in that row are the only ones checked at that moment.',
  'req-zero-resets': 'A 0 breaks every rectangle in its column. Its height goes back to 0, so no rectangle can pass through it.',
  'intuition-heights': 'After a row is finished, each column height is how many 1s stack up from that row to the top without a 0 in between.',
  'intuition-histogram': 'Once the heights are known for a row, the row looks like a bar chart. Finding the largest rectangle under a bar chart is the histogram problem.',
  'intuition-span': 'When a bar is popped, it is the shortest bar on one side of its rectangle. Its width runs from the bar left on the stack to the current column.',
  'chosen-strategy': 'The strategy is one histogram sweep per row. The heights are kept from row to row, so each row only updates its own cells.',
  'impl-start': 'Start with all heights at 0 and the overall best at 0. Nothing has been read yet.',
  'impl-heights': 'Each cell in the row updates its column. A 1 extends the height, and a 0 resets it.',
  'impl-sweep': 'The heights of this row are swept from left to right. A sentinel height of 0 at the end flushes the stack.',
  'impl-pop': 'A bar that is taller than the incoming height ends its rectangle here. Its width is the gap to the next smaller bar on the stack.',
  'impl-push': 'The current column waits on the stack, because a later column may still extend it.',
  'impl-row-end': 'The best rectangle with its bottom edge in this row is known. It is compared with the overall best.',
  'impl-done': 'Every row has been processed, so the overall best is the answer.',
}

const IMPLEMENTATION_PHASE = {
  'impl-start': 'init',
  'impl-heights': 'height_update',
  'impl-sweep': 'stack_sweep',
  'impl-pop': 'area_calc',
  'impl-push': 'stack_push',
  'impl-row-end': 'row_end',
  'impl-done': 'done',
}

// Fallback inputs for scenes whose lesson may not occur in the learner's own run.
const SAMPLE_GRID = '[["1","0","1"],["1","1","1"],["0","1","1"]]'
const EDGE_INPUTS = {
  'edge-single-cell': '[["1"]]',
  'edge-all-zeros': '[["0","0"],["0","0"]]',
  'edge-all-ones': '[["1","1","1"],["1","1","1"]]',
}

const sampleCache = {}
function sampleRun(json) {
  if (!sampleCache[json]) sampleCache[json] = buildTrace(parseInput(json))
  return sampleCache[json]
}

// Returns the frames that show one scene, and the run they came from.
function framesFor(sceneId, run) {
  const pick = (source, test) => source.frames.filter(test)
  const test = (() => {
    if (IMPLEMENTATION_PHASE[sceneId]) return frame => frame.phase === IMPLEMENTATION_PHASE[sceneId]
    switch (sceneId) {
      case 'req-row-bottom': return frame => frame.phase === 'row_start'
      case 'req-zero-resets': return frame => frame.phase === 'height_update' && frame.compare?.left?.value === '0'
      case 'intuition-heights': return frame => frame.phase === 'row_end'
      case 'intuition-histogram': return frame => frame.phase === 'stack_sweep' && frame.i === 0
      case 'intuition-span': return frame => frame.phase === 'area_calc'
      case 'chosen-strategy': return frame => frame.phase === 'row_end'
      case 'input-output':
      case 'expected-answer': return frame => frame.phase === 'done'
      default: return null
    }
  })()
  if (!test) return { source: run, frames: [] }
  if (EDGE_INPUTS[sceneId]) {
    const sample = sampleRun(EDGE_INPUTS[sceneId])
    return { source: sample, frames: pick(sample, frame => frame.phase === 'row_end' || frame.phase === 'done') }
  }
  if (run) {
    const own = pick(run, test)
    if (own.length) return { source: run, frames: own }
  }
  const sample = sampleRun(SAMPLE_GRID)
  return { source: sample, frames: pick(sample, test) }
}

export function getLearningSteps({ scene, run }) {
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  const { frames } = framesFor(scene.id, run)
  if (!frames.length) return [{ title: scene.title, narration: text }]
  return frames.map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
}

const CELL = { width: 34, height: 34 }

// The binary matrix. The current row has an outline, and the cell being updated is highlighted.
function MatrixGrid({ matrix, row, col, updating }) {
  const n = matrix[0]?.length ?? 0
  return <div aria-label="Binary matrix" style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, ${CELL.width}px)`, gap: 4, justifyContent: 'center', margin: '8px 0' }}>
    {matrix.map((cells, r) => cells.map((value, c) => {
      const hot = updating && r === row && c === col
      return <span key={`${r}-${c}`} style={{
        ...CELL, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: 6, fontFamily: 'monospace', fontWeight: 700,
        border: '1px solid var(--border)', background: value === '1' ? '#bbf7d0' : 'var(--surface)', color: value === '1' ? '#14532d' : 'var(--text)',
        outline: r === row ? '2px solid #f59e0b' : 'none', outlineOffset: 1, boxShadow: hot ? '0 0 0 3px #fbbf24' : 'none',
      }}>{value}</span>
    }))}
  </div>
}

// The column heights as bars. Stack members, the spanned columns and the popped column each get a colour.
function HeightBars({ heights, stack = [], span = null, popped = -1, reading = -1 }) {
  const max = Math.max(1, ...heights)
  return <div aria-label="Column heights" style={{ display: 'flex', gap: 6, alignItems: 'flex-end', justifyContent: 'center', height: 110, margin: '8px 0' }}>
    {heights.map((height, c) => {
      const inSpan = span && c >= span.left && c <= span.right
      const background = c === popped ? '#fca5a5' : c === reading ? '#fde68a' : inSpan ? '#bae6fd' : stack.includes(c) ? '#ddd6fe' : 'var(--surface2)'
      return <div key={c} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', fontSize: 12 }}>
        <strong>{height}</strong>
        <div style={{ width: 28, height: Math.max(4, (height / max) * 70), background, border: stack.includes(c) ? '2px solid #7c3aed' : '1px solid var(--border)', borderRadius: 4 }} />
        <span style={{ color: 'var(--text-muted)' }}>{c}</span>
      </div>
    })}
  </div>
}

function Legend() {
  return <p style={{ fontSize: 11, color: 'var(--text-muted)', margin: '4px 0' }}>
    Purple outline: on the stack. Blue: spanned by the measured rectangle. Red: the popped bar. Yellow: the bar being read.
  </p>
}

function FrameCard({ frame }) {
  const readingIndex = frame.phase === 'stack_sweep' && frame.i < frame.heights.length ? frame.i : -1
  return <li style={{ marginBottom: 10 }}>
    <p>{frame.message}</p>
    <MatrixGrid matrix={frame.matrix} row={frame.row} col={frame.col} updating={frame.phase === 'height_update'} />
    <HeightBars heights={frame.heights} stack={frame.stack} span={frame.span} popped={frame.phase === 'area_calc' ? frame.idx : -1} reading={readingIndex} />
    <p style={{ margin: 0, fontSize: 13 }}>row best: <output>{frame.rowBest ?? 0}</output> · best overall: <output>{frame.best}</output></p>
  </li>
}

// Shows a scene's frames. Each frame draws the real matrix, heights and stack from the trace.
function FrameScene({ sceneId, run }) {
  const { frames } = framesFor(sceneId, run)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>
      {frames.map((frame, index) => <FrameCard key={index} frame={frame} />)}
    </ol>
    <Legend />
  </>
}

// Shows the result for the current run, and the matrix that produced it.
function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <MatrixGrid matrix={run.input} row={-1} col={-1} updating={false} />
    <p>Result for the current input: <output>{run.result}</output></p>
    {last && <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{last.why}</p>}
  </>
}

function EdgeScene({ sceneId }) {
  const sample = sampleRun(EDGE_INPUTS[sceneId])
  return <>
    <p>{SCENE_TEXT[sceneId]}</p>
    <MatrixGrid matrix={sample.input} row={-1} col={-1} updating={false} />
    <p>Result for this example: <output>{sample.result}</output></p>
    <FrameScene sceneId={sceneId} run={null} />
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const text = SCENE_TEXT[id]
  if (!text) return <p>{scene.title}</p>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{text}</p>
    {run ? <Outcome run={run} /> : null}
  </>

  if (EDGE_INPUTS[id]) return <EdgeScene sceneId={id} />

  return <>
    <p>{text}</p>
    <FrameScene sceneId={id} run={run} />
  </>
}

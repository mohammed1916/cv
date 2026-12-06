// Scenes for the guided story. Every picture is drawn from frames of the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const SAMPLE_TEXT = '[[1,3,5],[8,10,12],[14,20,25]]\n20'
const EDGE_INPUTS = {
  'edge-single-cell': '[[4]]\n2',
  'edge-last-cell': '[[1,2],[3,4]]\n4',
  'edge-between-rows': '[[1,3],[6,9]]\n5',
}

const SCENE_TEXT = {
  'input-output': 'The input is a matrix of sorted integers, followed by a target on the next line. The output is true when the target is one of the cells, and false otherwise. The grid is drawn with the same cells the code reads.',
  'expected-answer': 'The answer depends only on whether the target occurs in the matrix. The search never needs to visit every cell, because the cells are sorted from left to right and from one row to the next.',
  'req-flat-order': 'Each row is sorted, and every row starts after the previous row ends. Read row by row, the whole grid is therefore one sorted list. The caption compares the last value of the first row with the first value of the second row.',
  'req-index-map': 'Number the cells 0, 1, 2 and so on, row by row. Index k sits in row floor(k ÷ columns) and column k mod columns. This mapping lets the code treat the grid as a single array without copying it.',
  'impl-start': 'Start with the window covering every flat index, from 0 to rows × columns − 1. The window shrinks each time the middle value is ruled out.',
  'impl-calc': 'Take the middle of the window and convert it to a row and a column. The value in that cell is the one compared with the target.',
  'impl-compare': 'Compare the middle value with the target. Equal values end the search, and otherwise the comparison decides which side of the middle can still hold the target.',
  'impl-search-right': 'The middle value is smaller than the target. Every index up to and including the middle is smaller too, so lo moves past it.',
  'impl-search-left': 'The middle value is larger than the target. Every index from the middle onward is larger too, so hi moves before it.',
  'impl-found': 'The middle value equals the target, so the function returns true.',
  'impl-not-found': 'The window is empty, which means every index has been ruled out. The function returns false.',
  'edge-single-cell': 'With one cell, the window holds one index. The only check is that cell, so the answer depends on whether that single value matches.',
  'edge-last-cell': 'The target sits in the bottom-right cell, the last flat index. The window must keep shrinking from the right until it reaches that index.',
  'edge-between-rows': 'The target falls between two values in the matrix, so it is not present. The search still ends with an empty window and returns false.',
  'chosen-strategy': 'Binary search on flat indices checks one middle cell per step and halves the window each time. It uses O(log(rows × columns)) time and O(1) extra space.',
}

const IMPLEMENTATION_PHASES = {
  'impl-calc': ['calc'],
  'impl-compare': ['compare', 'found'],
  'impl-search-right': ['lo'],
  'impl-search-left': ['hi'],
  'impl-found': ['found'],
  'impl-not-found': ['not_found'],
}

const frameMatches = (scene, frame) => {
  if (scene.id === 'impl-start') return frame.phase === 'init'
  return (IMPLEMENTATION_PHASES[scene.id] ?? []).includes(frame.phase)
}

const sampleRun = text => buildTrace(parseInput(text))

const cellStyle = (state) => ({
  minWidth: 44,
  textAlign: 'center',
  fontFamily: 'monospace',
  fontVariantNumeric: 'tabular-nums',
  padding: '4px 8px',
  borderRadius: 6,
  border: state === 'mid' ? '2px solid #d97706' : state === 'found' ? '2px solid #16a34a' : '1px solid var(--border)',
  background: state === 'mid' ? '#fde68a' : state === 'found' ? '#bbf7d0' : 'var(--surface)',
  color: state === 'mid' || state === 'found' ? '#0f172a' : 'var(--text)',
  opacity: state === 'outside' ? 0.35 : 1,
})

// Draws the matrix with flat indices. Cells outside the window [lo, hi] are faded and the middle cell is highlighted.
function FlatGrid({ matrix, lo = 0, hi = matrix.length * matrix[0].length - 1, mid = -1, found = false, label }) {
  const cols = matrix[0].length
  return <div style={{ overflowX: 'auto', margin: '8px 0' }}>
    <table aria-label={label} style={{ borderCollapse: 'separate', borderSpacing: 4 }}>
      <tbody>
        {matrix.map((row, r) => <tr key={r}>
          {row.map((value, c) => {
            const k = r * cols + c
            const inside = lo <= hi && k >= lo && k <= hi
            let state = inside ? 'in' : 'outside'
            if (k === mid) state = found ? 'found' : 'mid'
            return <td key={c} style={cellStyle(state)}>
              <small style={{ display: 'block', fontSize: 10, color: 'var(--text-muted)' }}>{k}</small>
              <b>{value}</b>
            </td>
          })}
        </tr>)}
      </tbody>
    </table>
  </div>
}

// Shows one frame's window and mapping, using the same numbers the code uses.
function FrameView({ run, frame }) {
  const matrix = run.input.matrix
  const cols = matrix[0].length
  return <section aria-label="Search state">
    <FlatGrid matrix={matrix} lo={frame.lo} hi={frame.hi} mid={frame.mid} found={frame.phase === 'found'} label="Matrix flattened by index" />
    {frame.mid >= 0
      ? <p>mid {frame.mid} → row {frame.r} (⌊{frame.mid} ÷ {cols}⌋), column {frame.c} ({frame.mid} mod {cols}) → value <b>{frame.value}</b> compared with target <b>{run.input.target}</b>.</p>
      : <p>Window is {frame.lo}…{frame.hi}, target <b>{run.input.target}</b>.</p>}
    {frame.compare && <p><output>{frame.compare.left.value} {frame.compare.op} {frame.compare.right.value}</output>: {frame.compare.verdict}</p>}
  </section>
}

function Outcome({ run }) {
  return <>
    <FlatGrid matrix={run.input.matrix} label="Input matrix" />
    <p>Target <b>{run.input.target}</b>. Result for the current input: <output>{String(run.result)}</output></p>
  </>
}

function FlatOrder({ run }) {
  const m = run.input.matrix
  return <>
    <FlatGrid matrix={m} label="Rows read in order" />
    {m.length > 1 && <p>Last value of row 0 is <b>{m[0][m[0].length - 1]}</b>, first value of row 1 is <b>{m[1][0]}</b>. {m[0][m[0].length - 1] < m[1][0] ? 'The first is smaller, so the rows chain.' : 'The rows do not chain for this input.'}</p>}
  </>
}

function IndexMap({ run }) {
  const m = run.input.matrix
  const cols = m[0].length
  const total = m.length * cols
  return <ul aria-label="Flat index mapping">
    {Array.from({ length: total }, (_, k) => <li key={k}>k = {k} → row {Math.floor(k / cols)}, column {k % cols}, value {m[Math.floor(k / cols)][k % cols]}</li>)}
  </ul>
}

// Shows the one frame of a sample run that the edge caption refers to, plus the full sample run.
function EdgeExample({ text }) {
  const sample = sampleRun(text)
  return <>
    <FlatGrid matrix={sample.input.matrix} label="Edge example" />
    <p>Result for this example: <output>{String(sample.result)}</output> after {sample.frames.length} frames.</p>
  </>
}

function StrategySummary({ run }) {
  const midpoints = run.frames.filter(frame => frame.phase === 'calc').length
  return <p>This run checked {midpoints} middle {midpoints === 1 ? 'cell' : 'cells'} before returning <output>{String(run.result)}</output>.</p>
}

// Main entry: the scene picture for each scene id.
export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const activeRun = run ?? sampleRun(SAMPLE_TEXT)

  if (id in EDGE_INPUTS) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample text={EDGE_INPUTS[id]} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={activeRun} />
  </>

  if (id === 'req-flat-order') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FlatOrder run={activeRun} />
  </>

  if (id === 'req-index-map') return <>
    <p>{SCENE_TEXT[id]}</p>
    <IndexMap run={activeRun} />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <StrategySummary run={activeRun} />
  </>

  if (id === 'impl-start' || id in IMPLEMENTATION_PHASES) {
    const frames = activeRun.frames.filter(frame => frameMatches(scene, frame))
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <FrameView run={activeRun} frame={frame} />
    </li>)}</ol>
  }

  return <p>{SCENE_TEXT[id] ?? ''}</p>
}

// Steps for the walkthrough. Frame scenes give one step per matching frame of the run; text scenes give one step.
export function getLearningSteps({ scene, run }) {
  const activeRun = run ?? sampleRun(SAMPLE_TEXT)
  if (scene.id in EDGE_INPUTS) return [{ title: scene.title, narration: SCENE_TEXT[scene.id] }]
  if (scene.id === 'impl-start' || scene.id in IMPLEMENTATION_PHASES) {
    return activeRun.frames.filter(frame => frameMatches(scene, frame)).map(frame => ({
      title: scene.title,
      narration: `${SCENE_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// Scenes for the guided story. Every picture is drawn from run data (run.input, run.frames and their snapshots) or from a fixed example grid.
import { edgeExamples, getLearningSteps, edgeAnswer } from './learningSteps'

export { getLearningSteps }

// Authored grid for the contiguity rule. It is not a LeetCode example.
const RULE_GRID = [[1, 1, 0, 1]]

const cellStyle = (on, inBlock) => ({
  width: 32, height: 32, textAlign: 'center', fontFamily: 'monospace', boxSizing: 'border-box', color: 'var(--text)',
  border: `${inBlock ? 2 : 1}px solid ${inBlock ? 'var(--primary)' : 'var(--border)'}`,
  background: inBlock ? 'color-mix(in srgb, var(--primary) 30%, var(--surface2))' : on ? 'color-mix(in srgb, var(--success) 30%, var(--surface2))' : 'transparent',
})

const footStyle = { width: 32, textAlign: 'center', fontFamily: 'monospace', color: 'var(--text)', padding: '2px 0' }

// The grid. `row` shades one row, `block` outlines a rectangle {r1, r2, c1, c2}, and `footer` adds a value under each column.
function Board({ rows, label, row = -1, block, footer }) {
  const inBlock = (r, c) => Boolean(block) && r >= block.r1 && r <= block.r2 && c >= block.c1 && c <= block.c2
  return <table aria-label={label} style={{ borderCollapse: 'collapse', margin: '8px 0' }}>
    <tbody>{rows.map((cells, r) => <tr key={r} style={{ background: r === row ? 'var(--surface2)' : 'transparent' }}>
      {cells.map((v, c) => <td key={c} style={cellStyle(v === 1, inBlock(r, c))}>{v}</td>)}
    </tr>)}</tbody>
    {footer && <tfoot><tr>{footer.map((v, c) => <td key={c} style={footStyle}>{v}</td>)}</tr></tfoot>}
  </table>
}

// Column heights as bars. Marked columns use the primary colour, and each value sits under its bar.
function Bars({ heights, marked = [], label }) {
  const top = Math.max(1, ...heights)
  return <div aria-label={label} style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 96, margin: '8px 0' }}>
    {heights.map((h, c) => <div key={c} style={{ width: 28, textAlign: 'center', fontFamily: 'monospace', color: 'var(--text)' }}>
      <div style={{
        height: Math.max(2, Math.round((h / top) * 70)), boxSizing: 'border-box', borderRadius: 4, border: '1px solid var(--border)',
        background: marked.includes(c) ? 'var(--primary)' : 'var(--success)',
      }} />
      {h}
    </div>)}
  </div>
}

// The rectangles counted for one span: one bar per height from 1 up to the span's minimum height.
function RectStack({ low, width }) {
  return <div aria-label="Rectangles counted for this span" style={{ display: 'flex', flexDirection: 'column-reverse', gap: 3, width, margin: '8px 0' }}>
    {Array.from({ length: low }, (_, i) => <div key={i} style={{
      height: 12, boxSizing: 'border-box', border: '1px solid var(--primary)',
      background: 'color-mix(in srgb, var(--primary) 45%, var(--surface2))',
    }} />)}
  </div>
}

// Indices kept on a stack of increasing heights while the columns are read left to right.
function monotonicStack(heights) {
  const stack = []
  heights.forEach((h, c) => {
    while (stack.length && heights[stack[stack.length - 1]] >= h) stack.pop()
    stack.push(c)
  })
  return stack
}

// The all-one rectangle with the largest area, found by checking every rectangle. Returns null when there are no ones.
function largestBlock(input) {
  let best = null
  const R = input.length, C = input[0].length
  for (let r1 = 0; r1 < R; r1++) for (let r2 = r1; r2 < R; r2++) for (let c1 = 0; c1 < C; c1++) for (let c2 = c1; c2 < C; c2++) {
    let ok = true
    for (let r = r1; r <= r2 && ok; r++) for (let c = c1; c <= c2; c++) if (input[r][c] !== 1) { ok = false; break }
    const area = (r2 - r1 + 1) * (c2 - c1 + 1)
    if (ok && (!best || area > best.area)) best = { r1, r2, c1, c2, area }
  }
  return best
}

const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i)
const framesOf = (run, phase) => (run?.frames ?? []).filter(f => f.phase === phase)

// The first count frame whose span covers more than one column, so the minimum rule is visible.
function multiSpanFrame(run) {
  const counts = framesOf(run, 'count')
  return counts.find(f => f.snapshot.right > f.snapshot.left) ?? counts[0]
}

// One operation from the implementation trace, drawn from its snapshot.
function StepView({ message, phase, snapshot, run }) {
  const { row, heights, total, left, right, low } = snapshot
  const hasSpan = left !== undefined && right !== undefined
  const block = hasSpan && row >= 0 ? { r1: row, r2: row, c1: left, c2: right } : undefined
  return <>
    <p role="status">{message}</p>
    <Board rows={run.input} label="Grid" row={row} block={block} footer={hasSpan ? undefined : heights} />
    {hasSpan && <>
      <Bars heights={heights} marked={range(left, right)} label="Column heights" />
      <p>Span from column {left + 1} to column {right + 1}, with height capped at {low}.</p>
    </>}
    {phase === 'count' && hasSpan && <RectStack low={low} width={(right - left + 1) * 32} />}
    <p>Total so far: <strong>{total}</strong></p>
  </>
}

// The picture for a text scene, from the run's grid and frames.
function TextVisual({ id, run }) {
  const input = run.input
  const R = input.length, C = input[0].length
  const finalHeights = framesOf(run, 'heights').at(-1)?.snapshot.heights ?? Array(C).fill(0)
  const block = largestBlock(input)
  const span = multiSpanFrame(run)

  if (id === 'input-output') return <>
    <Board rows={input} label="Grid" />
    <p>Answer for this grid: <strong>{run.result}</strong></p>
  </>

  if (id === 'count-meaning') return <>
    <Board rows={input} label="Grid" block={block} />
    {block
      ? <p>The outlined block is {block.r2 - block.r1 + 1} by {block.c2 - block.c1 + 1} and is one of the {run.result} submatrices counted.</p>
      : <p>This grid has no ones, so there is nothing to count.</p>}
  </>

  if (id === 'rule-contiguous') return <>
    <p><strong>Contiguous:</strong> columns 1 to 2 are all ones and touch each other.</p>
    <Board rows={RULE_GRID} label="Contiguous example" block={{ r1: 0, r2: 0, c1: 0, c2: 1 }} />
    <p><strong>Not contiguous:</strong> columns 1 to 4 include the zero, so they are not one rectangle.</p>
    <Board rows={RULE_GRID} label="Gap example" block={{ r1: 0, r2: 0, c1: 0, c2: 3 }} />
  </>

  if (id === 'why-fix-bottom') return <>
    <Board rows={input} label="Grid" row={R - 1} />
    <p>The shaded row is the bottom row. Each rectangle is counted once, under the row where it ends.</p>
  </>

  if (id === 'why-heights') return <>
    <Board rows={input} label="Grid" footer={finalHeights} />
    <Bars heights={finalHeights} label="Heights after the last row" />
    <p>Each value is the run of ones that ends at the last row in that column.</p>
  </>

  if (id === 'why-min-caps') {
    if (!span) return <p>No span of two or more columns occurs in this grid.</p>
    const { row, left, right, low } = span.snapshot
    return <>
      <Board rows={input} label="Grid" row={row} block={{ r1: row, r2: row, c1: left, c2: right }} footer={span.snapshot.heights} />
      <Bars heights={span.snapshot.heights} marked={range(left, right)} label="Heights for this span" />
      <p>Columns {left + 1} to {right + 1} are capped by their shortest column, which gives height {low}.</p>
    </>
  }

  if (id === 'why-count-per-span') {
    if (!span) return <p>No span of two or more columns occurs in this grid.</p>
    const { row, left, right, low } = span.snapshot
    return <>
      <Board rows={input} label="Grid" row={row} block={{ r1: row, r2: row, c1: left, c2: right }} />
      <RectStack low={low} width={(right - left + 1) * 32} />
      <p>This span gives {low} rectangle{low === 1 ? '' : 's'} with bottom row {row + 1}, one for each height up to {low}.</p>
    </>
  }

  if (id === 'alt-brute-force') {
    const candidates = (R * (R + 1) / 2) * (C * (C + 1) / 2)
    return <>
      <Board rows={input} label="Grid" block={block} />
      <p>Brute force tries {candidates} candidate blocks for this grid, and checks each block cell by cell. The outlined block is one of those candidates.</p>
    </>
  }

  if (id === 'alt-row-pairs') {
    const kept = input[0].map((_, c) => (input.every(row => row[c] === 1) ? 1 : 0))
    return <>
      <Board rows={input} label="Grid" row={R - 1} footer={kept} />
      <p>Using the first and last rows, the values under the grid mark the columns that are 1 in every row between them.</p>
    </>
  }

  if (id === 'alt-monotonic-stack') {
    const stack = monotonicStack(finalHeights)
    return <>
      <Board rows={input} label="Grid" footer={finalHeights} />
      <Bars heights={finalHeights} marked={stack} label="Histogram of the last row" />
      <p>Stack of column numbers, bottom to top: {stack.length ? stack.map(c => c + 1).join(', ') : 'empty'}.</p>
    </>
  }

  if (id === 'chosen-heights-sweep') return <>
    <Board rows={input} label="Grid" footer={finalHeights} />
    <p>This page traces {run.frames.length} frames across {R} rows and {C} columns, and each frame matches one operation.</p>
  </>

  return null
}

export default function LearningScenes({ scene, beat, run }) {
  const edge = edgeExamples[scene.id]
  if (edge) {
    const text = getLearningSteps({ scene, run })[0]?.narration
    return <>
      <p>{text}</p>
      <Board rows={edge} label="Example grid" />
      <p>Answer for this grid: <strong>{edgeAnswer(scene.id)}</strong></p>
    </>
  }
  const step = beat?.step
  if (step && run) return <StepView message={step.message} phase={step.phase} snapshot={step.snapshot} run={run} />
  const text = getLearningSteps({ scene, run })[0]?.narration
  return <>
    <p>{text}</p>
    {run && <TextVisual id={scene.id} run={run} />}
  </>
}

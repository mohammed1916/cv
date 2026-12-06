// Scenes for the guided story. Each picture is drawn from the same run the walkthrough uses.
import { edgeExamples } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

function MatrixTable({ matrix, highlightRow = -1 }) {
  return <table className="guided-table" aria-label="Matrix">
    <tbody>{matrix.map((row, r) => <tr key={r} className={r === highlightRow ? 'is-current' : ''}>
      {row.map((v, c) => <td key={c} className={v === 1 ? 'is-one' : ''}>{v}</td>)}
    </tr>)}</tbody>
  </table>
}

// Column heights drawn as bars. The bar height is the run of 1s ending in the current row.
// When order is given, bars are drawn in that order (for the sorted view) and the first `width` bars are highlighted.
function HeightBars({ heights, order = null, width = 0, label }) {
  const indices = order ?? heights.map((_, i) => i)
  const max = Math.max(1, ...heights)
  return <figure aria-label={label} style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 96 }}>
      {indices.map((col, pos) => {
        const h = heights[col]
        const hot = pos < width
        return <div key={pos} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 34 }}>
          <span style={{ fontFamily: 'monospace', fontSize: 12 }}>{h}</span>
          <div style={{
            width: 28, height: Math.max(2, (h / max) * 72), borderRadius: 4,
            background: hot ? 'var(--primary)' : 'var(--surface)', border: '1px solid var(--border)',
          }} />
          <span style={{ fontFamily: 'monospace', fontSize: 11 }}>c{col}</span>
        </div>
      })}
    </div>
  </figure>
}

// Rectangle of width j+1 and height sorted[j], drawn over a grid of cells.
function RectangleGrid({ rows, cols, width, height }) {
  return <div aria-label="Rectangle of ones" style={{ display: 'inline-grid', gridTemplateColumns: `repeat(${cols}, 18px)`, gap: 2, margin: '6px 0' }}>
    {Array.from({ length: rows }).flatMap((_, r) => Array.from({ length: cols }).map((__, c) => {
      const inRect = r >= rows - height && c < width
      return <span key={`${r}-${c}`} style={{
        width: 18, height: 18, borderRadius: 3, border: '1px solid var(--border)',
        background: inRect ? 'var(--primary)' : 'var(--surface)',
      }} />
    }))}
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const frame = beat?.step

  if (id === 'input-output' || id === 'goal') return <>
    <p>{beat?.narration ?? scene.title}</p>
    {run && <MatrixTable matrix={run.input} />}
  </>

  if (id.startsWith('edge-') || id.startsWith('req-') || id.startsWith('intuition-') || id.startsWith('alt-') || id === 'chosen-sorted-heights') {
    const example = edgeExamples.find(item => item.id === id)
    return <>
      <p>{beat?.narration ?? scene.title}</p>
      {example && <p><small>Example input: <code>{example.input}</code></small></p>}
    </>
  }

  if (id === 'heights' && run && frame) return <>
    <p role="status">{beat?.narration ?? scene.title}</p>
    <MatrixTable matrix={run.input} highlightRow={frame.row} />
    <HeightBars heights={frame.snapshot.h} label="Column heights for this row" />
  </>

  if (id === 'sort' && run && frame) return <>
    <p role="status">{beat?.narration ?? scene.title}</p>
    <HeightBars heights={frame.snapshot.h} order={frame.snapshot.h.map((_, i) => orderOf(frame.snapshot.h, i))} label="Heights sorted from tallest" />
    <p>Sorted heights: {frame.sorted.join(', ')}</p>
  </>

  if (id === 'area' && run && frame) {
    const width = frame.j + 1
    return <>
      <p role="status">{beat?.narration ?? scene.title}</p>
      <HeightBars heights={frame.sorted} width={width} label="Sorted heights with the first columns highlighted" />
      <RectangleGrid rows={Math.max(1, ...frame.sorted)} cols={run.input[0].length} width={width} height={frame.sorted[frame.j]} />
      <p>Width {width} times height {frame.sorted[frame.j]} gives area {frame.area}. Best so far: {frame.snapshot.best}.</p>
    </>
  }

  if (id === 'done' && run) return <>
    <p role="status">{beat?.narration ?? scene.title}</p>
    <MatrixTable matrix={run.input} />
    <p>Result: <output>{run.result}</output></p>
  </>

  return <p>{beat?.narration ?? scene.title}</p>
}

// Index of the column whose height is the i-th largest. Ties keep the lower column index first.
function orderOf(heights, i) {
  const idx = heights.map((_, k) => k).sort((a, b) => heights[b] - heights[a] || a - b)
  return idx[i]
}

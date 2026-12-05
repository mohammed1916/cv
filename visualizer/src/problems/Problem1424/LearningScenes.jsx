// Scenes for the guided story. Pictures come from the same inputs and trace the walkthrough uses.
import { EDGE_CASES, getLearningSteps } from './learningSteps.js'
import { buildTrace } from './algorithm.js'

export { getLearningSteps }

const cellBox = { minWidth: 34, textAlign: 'center', padding: '4px 6px', border: '1px solid var(--border)' }

function chipStyle(hot) {
  return {
    display: 'inline-block', minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '3px 6px',
    borderRadius: 6, border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
    background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
  }
}

// Read-order numbers for cells, using only the first `limit` reads of the run.
function readNumbers(run, limit = Infinity) {
  const numbers = new Map()
  run.frames.filter(frame => frame.phase === 'emit').slice(0, limit)
    .forEach((frame, n) => numbers.set(`${frame.snapshot.cell[0]},${frame.snapshot.cell[1]}`, n + 1))
  return (i, j) => (numbers.has(`${i},${j}`) ? `read #${numbers.get(`${i},${j}`)}` : null)
}

// A ragged grid. Cells on the highlighted anti-diagonal are shaded; the current cell is bold; `note` adds a small label.
function Grid({ rows, diagonal = -1, current = null, note = null }) {
  const width = Math.max(...rows.map(row => row.length))
  return <table className="guided-table" aria-label="Ragged grid, rows top to bottom" style={{ borderCollapse: 'collapse', margin: '8px 0' }}>
    <tbody>{rows.map((row, i) => <tr key={i}>
      {Array.from({ length: width }, (_, j) => {
        if (j >= row.length) return <td key={j} aria-hidden="true" style={{ border: '1px dashed var(--border)', opacity: 0.4 }}>skip</td>
        const onDiagonal = diagonal >= 0 && i + j === diagonal
        const here = current && current[0] === i && current[1] === j
        return <td key={j} data-current={here || undefined} className={onDiagonal ? 'is-active' : undefined} style={{
          ...cellBox,
          background: onDiagonal ? 'var(--primary)' : 'var(--surface)',
          color: onDiagonal ? 'var(--on-primary, #fff)' : 'var(--text)',
          fontWeight: here ? 700 : 400,
          outline: here ? '2px solid currentColor' : undefined,
        }}>
          {row[j]}
          {note && note(i, j) && <small style={{ display: 'block', fontSize: '0.7em', opacity: 0.85 }}>{note(i, j)}</small>}
        </td>
      })}
    </tr>)}</tbody>
  </table>
}

// A list of values in order; the value at `at` is highlighted.
function Chips({ values, at = -1, label }) {
  if (!values.length) return <small>none yet</small>
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {values.map((value, k) => <span key={k} style={chipStyle(k === at)}>{value}</span>)}
  </div>
}

// Cells as chips, each showing its value, diagonal and row.
function CellChips({ cells }) {
  return <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {cells.map(cell => <span key={`${cell.i},${cell.j}`} style={chipStyle(false)}>
      {cell.value} <small>{`d${cell.d} row ${cell.i}`}</small>
    </span>)}
  </div>
}

// One box per diagonal key, listing the values placed in it. `hot` is the key being worked on.
function Buckets({ buckets, hot = null, at = -1 }) {
  const keys = Object.keys(buckets).map(Number).sort((a, b) => a - b)
  return <div aria-label="Buckets by diagonal" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '8px 0' }}>
    {keys.map(key => <div key={key} style={{
      border: '1px solid var(--border)', borderRadius: 6, padding: 6,
      background: key === hot ? 'var(--primary)' : 'var(--surface)',
      color: key === hot ? 'var(--on-primary, #fff)' : 'var(--text)',
    }}>
      <small>{`diagonal ${key}`}</small>
      <Chips values={buckets[key]} at={key === hot ? at : -1} />
    </div>)}
  </div>
}

// The buckets as they stand after the last placement.
function finalBuckets(run) {
  return run.frames.filter(frame => frame.phase === 'bucket').at(-1)?.snapshot.buckets ?? {}
}

function diagonalCells(rows) {
  return rows.flatMap((row, i) => row.map((value, j) => ({ i, j, d: i + j, value })))
}

function EdgeExample({ edge }) {
  const edgeRun = buildTrace(edge.input)
  return <>
    <Grid rows={edge.input} note={readNumbers(edgeRun)} />
    <Chips values={edgeRun.result} label="Output" />
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const edge = EDGE_CASES[id]
  if (edge) return <EdgeExample edge={edge} />

  const reads = readNumbers(run)
  const cells = diagonalCells(run.input)
  const rowCount = run.input.length
  const width = Math.max(...run.input.map(row => row.length))
  const snap = beat?.step?.snapshot

  if (id === 'input-output') return <>
    <Grid rows={run.input} note={reads} />
    <Chips values={run.result} label="Output" />
  </>

  if (id === 'expected-order') return <Grid rows={run.input} diagonal={1} note={reads} />

  if (id === 'diagonal-key') return <Grid rows={run.input} diagonal={1} note={(i, j) => `d ${i + j}`} />

  if (id === 'bucket-then-read') return <>
    <Grid rows={run.input} note={(i, j) => `d ${i + j}`} />
    <Buckets buckets={finalBuckets(run)} />
    <Chips values={run.result} label="Output after reading the buckets" />
  </>

  if (id === 'bottom-first') {
    // Show the diagonal with the most placements: placement order is row by row, reading is bottom first.
    const key = [...new Set(cells.map(cell => cell.d))]
      .sort((a, b) => cells.filter(c => c.d === b).length - cells.filter(c => c.d === a).length)[0] ?? 0
    const placed = cells.filter(cell => cell.d === key)
    return <>
      <p>{`Diagonal ${key}, placed row by row:`}</p>
      <CellChips cells={placed} />
      <p>Read bottom cell first:</p>
      <CellChips cells={[...placed].reverse()} />
    </>
  }

  if (id === 'brute-force-sort') {
    const sorted = [...cells].sort((a, b) => a.d - b.d || b.i - a.i)
    return <>
      <p>Records as they are found, row by row:</p>
      <CellChips cells={cells} />
      <p>After sorting by diagonal, then by descending row:</p>
      <CellChips cells={sorted} />
    </>
  }

  if (id === 'diagonal-scan') {
    const checks = rowCount * (rowCount + width - 1)
    return <>
      <Grid rows={run.input} note={(i, j) => `d ${i + j}`} />
      <p>{`The scan checks ${rowCount} rows for each of ${rowCount + width - 1} diagonals, which is ${checks} positions. The input holds ${cells.length} values.`}</p>
    </>
  }

  if (id === 'bucket-by-diagonal') return <>
    <Buckets buckets={finalBuckets(run)} />
    <Chips values={run.result} label="Read order" />
  </>

  if (id === 'chosen-approach') {
    const checks = rowCount * (rowCount + width - 1)
    const rows = [
      ['Sort every cell', `${cells.length} records, then a sort`],
      ['Scan the box', `${checks} position checks`],
      ['Buckets by diagonal', `${cells.length} placements and ${cells.length} reads`],
    ]
    return <table aria-label="Approach comparison for this input" style={{ borderCollapse: 'collapse', margin: '8px 0' }}>
      <tbody>{rows.map(([name, cost], k) => <tr key={name} style={{ fontWeight: k === 2 ? 700 : 400 }}>
        <th style={{ textAlign: 'left', padding: '4px 10px' }}>{name}</th>
        <td style={{ padding: '4px 10px' }}>{cost}</td>
      </tr>)}</tbody>
    </table>
  }

  // Implementation scenes: the step's own snapshot drives the picture.
  if (!snap) return <Grid rows={run.input} note={reads} />

  if (id === 'place-values') return <>
    <Grid rows={run.input} diagonal={snap.diagonal} current={snap.cell} note={(i, j) => `d ${i + j}`} />
    <Buckets buckets={snap.buckets} hot={snap.diagonal} />
  </>

  if (id === 'next-diagonal') return <>
    <Grid rows={run.input} diagonal={snap.diagonal} note={(i, j) => `d ${i + j}`} />
    <Buckets buckets={snap.buckets} hot={snap.diagonal} />
  </>

  if (id === 'read-diagonal') return <>
    <Grid rows={run.input} diagonal={snap.diagonal} current={snap.cell} note={readNumbers(run, snap.output.length)} />
    <Chips values={snap.output} at={snap.output.length - 1} label="Output so far" />
  </>

  // finish
  return <>
    <Grid rows={run.input} note={reads} />
    <Chips values={snap.output} label="Output" />
  </>
}

// Scenes for the guided story. Text scenes show their narration and a picture drawn from the same grid, row and trace data the walkthrough uses.
import { edgeExamples, getLearningSteps, TEXT, validRows, rowShape, compatible } from './learningSteps.js'
import { buildTrace, parseInput } from './algorithm.js'

export { getLearningSteps }

const PALETTE = ['#e76f51', '#2a9d8f', '#e9c46a']
const LETTERS = ['A', 'B', 'C']

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }
const cell = { width: 30, height: 30, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', fontWeight: 700, color: '#111', border: '1px solid var(--border)', borderRadius: 4 }

// A grid of colour indices. A cell is outlined when it touches an equal colour, left-right or up-down.
function Grid({ rows, label }) {
  return <div aria-label={label} style={{ display: 'inline-grid', gap: 4, margin: '6px 0' }}>
    {rows.map((row, r) => <div key={r} style={{ display: 'flex', gap: 4 }}>
      {row.map((colour, c) => {
        const clash = row[c - 1] === colour || row[c + 1] === colour || (rows[r - 1]?.[c] === colour) || (rows[r + 1]?.[c] === colour)
        return <span key={c} aria-label={clash ? 'touching equal colour' : undefined} style={{ ...cell, background: PALETTE[colour], outline: clash ? '3px solid var(--danger, #c0392b)' : 'none' }}>{LETTERS[colour]}</span>
      })}
    </div>)}
  </div>
}

// One row drawn as a strip, with its shape named beside it.
function RowShape({ row }) {
  return <div aria-label={`${rowShape(row)} row`} style={{ display: 'flex', gap: 8, alignItems: 'center', color: 'var(--text)' }}>
    <small style={{ width: 40 }}>{rowShape(row)}</small>
    <Grid rows={[row]} label={`${rowShape(row)} row sample`} />
  </div>
}

// The twelve valid rows, grouped by shape, so the two categories are visible as six and six.
function RowList({ rows }) {
  return <div style={{ display: 'grid', gap: 4, color: 'var(--text)' }}>
    {['ABA', 'ABC'].map(shape => <div key={shape} aria-label={`${shape} rows`} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
      <small style={{ width: 40 }}>{shape}</small>
      {rows.filter(r => rowShape(r) === shape).map((r, i) => <span key={i} style={{ display: 'inline-flex', gap: 2 }}>
        {r.map((colour, c) => <span key={c} style={{ ...cell, width: 20, height: 20, fontSize: 11, background: PALETTE[colour] }}>{LETTERS[colour]}</span>)}
      </span>)}
    </div>)}
  </div>
}

// Twelve by twelve table: a filled square means the row on the left can sit above the row on the top.
function StateGrid({ rows }) {
  return <table aria-label="Row pairs that can sit one above the other" style={{ borderCollapse: 'collapse' }}>
    <tbody>{rows.map((above, i) => <tr key={i}>
      {rows.map((below, j) => <td key={j} aria-label={compatible(above, below) ? 'compatible' : undefined} style={{ width: 12, height: 12, border: '1px solid var(--border)', background: compatible(above, below) ? 'var(--primary)' : 'var(--surface)' }} />)}
    </tr>)}</tbody>
  </table>
}

// Two bars per row for the ABA and ABC totals, scaled to the largest value shown.
function TotalsBars({ points, label }) {
  const max = Math.max(1, ...points.flatMap(p => [p.aba, p.abc]))
  return <div aria-label={label} style={{ display: 'flex', gap: 2, alignItems: 'flex-end', height: 120, color: 'var(--text)' }}>
    {points.map(p => <div key={p.row} title={`row ${p.row}: ABA ${p.aba}, ABC ${p.abc}`} style={{ display: 'flex', gap: 1, alignItems: 'flex-end', height: '100%' }}>
      <span style={{ width: 4, height: `${(p.aba / max) * 100}%`, background: 'var(--primary)' }} />
      <span style={{ width: 4, height: `${(p.abc / max) * 100}%`, background: 'var(--surface2)', border: '1px solid var(--border)' }} />
    </div>)}
  </div>
}

// Grid cells in a column of three, to show the 3 by n layout the input describes.
function GridSize({ rows }) {
  return <div aria-label="Grid size" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 14px)', gap: 2, margin: '6px 0' }}>
    {Array.from({ length: rows * 3 }, (_, i) => <span key={i} style={{ width: 14, height: 14, border: '1px solid var(--border)', borderRadius: 2, background: 'var(--surface)' }} />)}
  </div>
}

// A small table for the two fixed edge examples, so the scene shows the numbers its text states.
function EdgeTable({ rows }) {
  return <table aria-label="Worked small example" style={{ borderCollapse: 'collapse', color: 'var(--text)', fontFamily: 'monospace' }}>
    <thead><tr><th style={chip}>rows</th><th style={chip}>ABA rows</th><th style={chip}>ABC rows</th><th style={chip}>answer</th></tr></thead>
    <tbody>{rows.map(r => <tr key={r.rows}><td style={chip}>{r.rows}</td><td style={chip}>{r.aba}</td><td style={chip}>{r.abc}</td><td style={chip}>{r.answer}</td></tr>)}</tbody>
  </table>
}

// The totals a frame leaves behind, read straight from its snapshot.
function FrameState({ step }) {
  const s = step.snapshot ?? {}
  return <div style={{ display: 'grid', gap: 6, color: 'var(--text)' }}>
    <p><strong>{step.message}</strong></p>
    <table aria-label="Row totals" style={{ borderCollapse: 'collapse', fontFamily: 'monospace' }}>
      <thead><tr><th style={chip}>row</th><th style={chip}>ABA</th><th style={chip}>ABC</th></tr></thead>
      <tbody><tr><td style={chip}>{s.row}</td><td style={chip}>{s.aba}</td><td style={chip}>{s.abc}</td></tr></tbody>
    </table>
    {s.total !== undefined && <output aria-label="Total">{`Total: ${s.total}`}</output>}
  </div>
}

// The wrap-around rows of the longest example, showing the raw sum next to its remainder.
function WrapTable() {
  const trace = buildTrace(edgeExamples.maxRows)
  const wrap = edgeExamples.wrapRow
  const rows = trace.frames.filter(f => f.kind === 'transition' && f.snapshot.row >= wrap - 1 && f.snapshot.row <= wrap)
  return <table aria-label="Rows around the first wrap" style={{ borderCollapse: 'collapse', color: 'var(--text)', fontFamily: 'monospace' }}>
    <thead><tr><th style={chip}>row</th><th style={chip}>raw ABA</th><th style={chip}>ABA after %</th><th style={chip}>raw ABC</th><th style={chip}>ABC after %</th></tr></thead>
    <tbody>{rows.map(f => <tr key={f.snapshot.row}>
      <td style={chip}>{f.snapshot.row}</td><td style={chip}>{f.snapshot.rawAba}</td><td style={chip}>{f.snapshot.nextAba}</td><td style={chip}>{f.snapshot.rawAbc}</td><td style={chip}>{f.snapshot.nextAbc}</td>
    </tr>)}</tbody>
  </table>
}

// Accepted and refused inputs, each sent through the real parser.
function ParseCheck() {
  const samples = ['1', '60', '0', '-3', '2.5', 'words']
  return <table aria-label="Input checks" style={{ borderCollapse: 'collapse', color: 'var(--text)', fontFamily: 'monospace' }}>
    <thead><tr><th style={chip}>input</th><th style={chip}>result</th></tr></thead>
    <tbody>{samples.map(text => {
      let verdict
      try { verdict = `accepted as ${parseInput(text)}` } catch { verdict = 'refused' }
      return <tr key={text}><td style={chip}>{text}</td><td style={chip}>{verdict}</td></tr>
    })}</tbody>
  </table>
}

// Counts of compatible next rows for a sample row of each shape, computed from the enumerated rows.
function TransitionCounts() {
  const shapes = ['ABA', 'ABC']
  return <table aria-label="Compatible next rows" style={{ borderCollapse: 'collapse', color: 'var(--text)', fontFamily: 'monospace' }}>
    <thead><tr><th style={chip}>this row</th><th style={chip}>next ABA</th><th style={chip}>next ABC</th></tr></thead>
    <tbody>{shapes.map(shape => {
      const above = validRows.find(r => rowShape(r) === shape)
      const next = validRows.filter(r => compatible(above, r))
      return <tr key={shape}>
        <td style={chip}>{shape}</td>
        <td style={chip}>{next.filter(r => rowShape(r) === 'ABA').length}</td>
        <td style={chip}>{next.filter(r => rowShape(r) === 'ABC').length}</td>
      </tr>
    })}</tbody>
  </table>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const step = beat?.step
  const paragraphs = (beat?.narration ?? TEXT[id] ?? scene.title).split(/(?<=\.)\s+/)

  if (step) return <>
    <p role="status">{step.why}</p>
    <FrameState step={step} />
  </>

  const done = run?.frames.find(f => f.kind === 'done')
  const firstTransition = run?.frames.find(f => f.kind === 'transition')
  const n = run?.input ?? 1
  const carryPoints = run ? run.frames.filter(f => f.kind === 'first-row' || f.kind === 'carry').map(f => ({ row: f.snapshot.row, aba: f.snapshot.aba, abc: f.snapshot.abc })) : []
  const longRun = buildTrace(edgeExamples.maxRows).frames.filter(f => f.kind === 'carry').map(f => ({ row: f.snapshot.row, aba: f.snapshot.aba, abc: f.snapshot.abc }))

  return <>
    {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
    {id === 'input-output' && <>
      <GridSize rows={n} />
      <p>{`Rows shown: ${n}, so the grid has ${3 * n} cells.`}</p>
    </>}
    {id === 'expected-answer' && done && <output aria-label="Final sum">{`ABA ${done.snapshot.aba} + ABC ${done.snapshot.abc} = ${done.snapshot.total}`}</output>}
    {id === 'adjacent-rule' && <>
      <Grid rows={[[0, 1, 0], [1, 0, 2]]} label="Valid grid example" />
      <p>Every touching pair differs, so this grid is valid.</p>
      <Grid rows={[[0, 1, 0], [0, 2, 1]]} label="Invalid grid example" />
      <p>In the second grid the two cells in the first column match each other, so the grid is refused.</p>
    </>}
    {id === 'row-patterns' && <>
      <RowShape row={[0, 1, 0]} />
      <RowShape row={[0, 1, 2]} />
    </>}
    {id === 'edge-one-row' && <EdgeTable rows={[{ rows: edgeExamples.oneRow, aba: 6, abc: 6, answer: edgeExamples.oneRowAnswer }]} />}
    {id === 'edge-one-transition' && <EdgeTable rows={[
      { rows: 1, aba: 6, abc: 6, answer: 12 },
      { rows: edgeExamples.oneTransition, aba: 30, abc: 24, answer: edgeExamples.oneTransitionAnswer },
    ]} />}
    {id === 'edge-first-wrap' && <>
      <WrapTable />
      {run && <output aria-label="Wrap row">{`First row past the modulus: ${edgeExamples.wrapRow}`}</output>}
    </>}
    {id === 'edge-max-rows' && <TotalsBars points={longRun} label="Totals for the largest input" />}
    {id === 'edge-zero-rows' && <ParseCheck />}
    {id === 'edge-non-integer' && <ParseCheck />}
    {id === 'pattern-carries' && <RowList rows={validRows} />}
    {id === 'transition-counts' && <>
      <TransitionCounts />
      {firstTransition && <p aria-label="First transition">{`Row 2 check: ABA = 3 x ${firstTransition.snapshot.aba} + 2 x ${firstTransition.snapshot.abc} = ${firstTransition.snapshot.rawAba}`}</p>}
    </>}
    {id === 'two-totals' && firstTransition && <table aria-label="Two totals carried forward" style={{ borderCollapse: 'collapse', color: 'var(--text)', fontFamily: 'monospace' }}>
      <thead><tr><th style={chip}>row</th><th style={chip}>ABA in</th><th style={chip}>ABC in</th><th style={chip}>ABA out</th><th style={chip}>ABC out</th></tr></thead>
      <tbody><tr><td style={chip}>{firstTransition.snapshot.row}</td><td style={chip}>{firstTransition.snapshot.aba}</td><td style={chip}>{firstTransition.snapshot.abc}</td><td style={chip}>{firstTransition.snapshot.nextAba}</td><td style={chip}>{firstTransition.snapshot.nextAbc}</td></tr></tbody>
    </table>}
    {id === 'brute-force-grid' && <>
      <p aria-label="Candidate count">{`For ${n} rows the brute force tries 3 to the power ${3 * n} colourings.`}</p>
      <Grid rows={[[0, 1, 2]]} label="Three choices per cell" />
    </>}
    {id === 'row-state-dp' && <StateGrid rows={validRows} />}
    {id === 'category-totals' && <>
      <RowList rows={validRows} />
      <TransitionCounts />
    </>}
    {id === 'chosen-strategy' && run && <TotalsBars points={carryPoints} label="Totals carried row by row" />}
  </>
}

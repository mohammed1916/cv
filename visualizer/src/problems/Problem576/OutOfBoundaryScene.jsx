// Grid of cells with the current cell, the cell being tried, and the call stack. Outside-the-grid moves
// are drawn as an exit ring around the border, so an out-of-bounds step is visible.

const CELL = 52

export default function OutOfBoundaryScene({ run, step }) {
  const { m, n, maxMove, startRow, startColumn } = run.input
  const current = step && step.r != null ? [step.r, step.c] : null
  const next = step?.next ?? null
  const exitHere = step?.phase === 'bounds'

  const cellStyle = (r, c) => {
    const isCurrent = current && current[0] === r && current[1] === c
    const isNext = next && next[0] === r && next[1] === c
    const isStart = r === startRow && c === startColumn
    let background = 'var(--surface2)'
    let border = 'var(--border, #64748b)'
    if (isCurrent) { background = 'rgba(56,189,248,0.25)'; border = '#38bdf8' }
    if (isNext && !exitHere) { border = '#f59e0b' }
    return { background, border: `2px ${isStart ? 'double' : 'solid'} ${border}` }
  }

  const nextOutside = next && (next[0] < 0 || next[0] >= m || next[1] < 0 || next[1] >= n)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: 16, height: '100%', overflow: 'auto' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6 }}>
            Grid {m} × {n} (double border = start, blue = current call, amber = next cell)
          </div>
          <div style={{ position: 'relative', display: 'inline-block', padding: 14, borderRadius: 8, border: '2px dashed #f87171' }}
            aria-label="Grid with an outer ring for moves that leave the grid">
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, ${CELL}px)`, gap: 4 }}>
              {Array.from({ length: m }, (_, r) => Array.from({ length: n }, (_, c) => (
                <div key={`${r}-${c}`} style={{
                  width: CELL, height: CELL, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'monospace', fontSize: 12, ...cellStyle(r, c),
                }}>{r},{c}</div>
              )))}
            </div>
          </div>
          {nextOutside && (
            <div style={{ fontSize: 12, marginTop: 6, color: exitHere ? '#22c55e' : '#f59e0b' }}>
              {exitHere ? 'Next move left the grid: it counts 1.' : 'The next move leaves the grid (dashed ring).'}
            </div>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(90px, 1fr))', gap: 10, minWidth: 220 }}>
          <Stat label="Moves left" value={step?.moves ?? maxMove} />
          <Stat label="Running total" value={step?.total ?? '—'} />
          <Stat label="Memo entries" value={step?.memoSize ?? 0} />
          <Stat label="Last memo" value={step?.lastMemo ? `(${step.lastMemo.r},${step.lastMemo.c},${step.lastMemo.moves}) = ${step.lastMemo.value}` : '—'} />
        </div>
      </div>

      <div>
        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6 }}>Call stack (outermost first)</div>
        <ol style={{ display: 'flex', gap: 6, flexWrap: 'wrap', listStyle: 'none', padding: 0, margin: 0 }}>
          {(step?.stack ?? []).map((call, index) => (
            <li key={index} style={{ padding: '4px 8px', borderRadius: 4, background: 'var(--surface2)', fontFamily: 'monospace', fontSize: 12 }}>
              explore({call.r}, {call.c}, {call.moves})
            </li>
          ))}
        </ol>
      </div>

      <div style={{ fontSize: 13, padding: 12, borderRadius: 6, background: 'var(--surface2)' }} aria-live="polite">
        {step?.message ?? 'Press Play to begin.'}
      </div>
      {step?.phase === 'result' && (
        <div style={{ padding: 12, borderRadius: 6, border: '2px solid #22c55e', textAlign: 'center', fontWeight: 700 }}>
          Paths out of the grid: {step.value}
        </div>
      )}
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <div style={{ padding: 10, borderRadius: 6, background: 'var(--surface2)' }}>
      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{label}</div>
      <div style={{ fontFamily: 'monospace', fontWeight: 700 }}>{value}</div>
    </div>
  )
}

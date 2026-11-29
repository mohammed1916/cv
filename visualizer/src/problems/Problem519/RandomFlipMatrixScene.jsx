// Unique scene for Problem 519: the matrix with flipped cells, plus the virtual slot mapping
// that redirects each drawn index. It reads only `run` and the frame it is given.
export default function RandomFlipMatrixScene({ run, step }) {
  const { m, n } = run.input
  const flipped = new Set(step.flipped)
  const current = step.cell
  const mappingRows = step.mapping.map(([slot, cell]) => ({ slot, cell }))
  const isInFront = slot => slot >= step.total && step.total >= 0

  return <div className="rf-scene">
    <section aria-label="Matrix">
      <h4>Matrix {m}×{n}: {step.total} cell{step.total === 1 ? '' : 's'} still unflipped</h4>
      <div className="rf-grid" style={{ gridTemplateColumns: `repeat(${n}, 40px)` }}>
        {Array.from({ length: m * n }).map((_, cell) => {
          const row = Math.floor(cell / n)
          const col = cell % n
          const isFlipped = flipped.has(cell)
          const isCurrent = current === cell && (step.phase === 'swap' || step.phase === 'return')
          const cls = isCurrent ? 'rf-cell--current' : isFlipped ? 'rf-cell--flipped' : ''
          return <div key={cell} className={`rf-cell ${cls}`} aria-label={`row ${row} column ${col} ${isFlipped ? 'flipped' : 'unflipped'}`}>
            <small>[{row},{col}]</small>
            <strong>{isFlipped ? '1' : '0'}</strong>
          </div>
        })}
      </div>
      <p className="rf-legend"><span className="rf-chip rf-chip--current">just returned</span><span className="rf-chip rf-chip--flipped">flipped (returned before)</span></p>
    </section>
    <section aria-label="Draw and mapping">
      <h4>Draw and redirect</h4>
      <p className="rf-note">{step.r === null ? 'No draw in this scene.' : `Draw r = ${step.r} (slot ${step.r}); last unflipped slot is ${step.total}.`}</p>
      <div className="rf-map">
        {mappingRows.length === 0 ? <span className="rf-empty">mapping is empty: every slot i stands for cell i</span>
          : mappingRows.map(({ slot, cell }) => <span key={slot} className={`rf-pair${slot === step.r ? ' rf-pair--drawn' : ''}${isInFront(slot) ? ' rf-pair--tail' : ''}`}>
            slot {slot} → cell {cell}
          </span>)}
      </div>
    </section>
    <section aria-label="Returned cells">
      <h4>Returned so far (since the last reset)</h4>
      <div className="rf-returned">
        {step.flipped.length === 0 ? <span className="rf-empty">none</span>
          : step.flipped.map(cell => <span key={cell} className="rf-ret">[{Math.floor(cell / n)}, {cell % n}]</span>)}
      </div>
    </section>
    <style>{`
      .rf-scene{display:flex;flex-direction:column;gap:12px}
      .rf-scene h4{margin:0 0 6px;font-size:12px}
      .rf-grid{display:grid;gap:4px}
      .rf-cell{display:flex;flex-direction:column;align-items:center;justify-content:center;width:40px;height:40px;border:2px solid var(--border);border-radius:4px;background:var(--surface2)}
      .rf-cell small{font-size:9px;color:var(--text-muted)}
      .rf-cell strong{font-family:monospace;font-size:13px}
      .rf-cell--flipped{background:#e9d5ff;border-color:#c084fc;color:#0f172a;}
      .rf-cell--current{background:#f472b6;border-color:#ec4899;color:#fff}
      .rf-legend{display:flex;gap:6px;flex-wrap:wrap;font-size:11px;margin:6px 0 0}
      .rf-chip{padding:2px 6px;border-radius:4px;border:1px solid var(--border)}
      .rf-chip--current{background:#f472b6;border-color:#ec4899;color:#fff}
      .rf-chip--flipped{background:#e9d5ff;border-color:#c084fc;color:#0f172a;}
      .rf-note{font-size:12px;margin:0 0 6px}
      .rf-map,.rf-returned{display:flex;gap:6px;flex-wrap:wrap;min-height:30px;padding:6px;border-radius:4px;background:var(--surface)}
      .rf-pair{padding:4px 8px;border:1px solid #c084fc;border-radius:4px;font-family:monospace;font-size:11px;background:var(--surface2)}
      .rf-pair--drawn{background:#f472b6;color:#fff;border-color:#ec4899}
      .rf-pair--tail{border-style:dashed}
      .rf-ret{padding:4px 8px;border:1px solid #c084fc;border-radius:4px;font-family:monospace;font-size:12px;font-weight:700;color:#7c3aed;background:#faf5ff}
      .rf-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}

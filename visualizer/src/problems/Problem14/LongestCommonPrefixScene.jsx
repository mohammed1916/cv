import PointerRail from '../../components/shared/PointerRail';

// Unique scene for Problem 14: every string as a rail, with the scanned column pointer,
// the confirmed prefix shaded on each rail, and the mismatch marked in red.
// It reads only the frame it is given, so seeking backward needs no history.
export default function LongestCommonPrefixScene({ run, step }) {
  const strs = run.input.strs
  const prefixLength = step.prefix?.length ?? 0
  const mismatchRow = step.phase === 'mismatch' || step.phase === 'out_of_bounds' ? step.row : null

  return <div className="lcp-scene">
    <section aria-label="Strings">
      <h4>Strings · column {step.col ?? '—'}</h4>
      <div className="lcp-rows">
        {strs.map((word, row) => {
          const active = step.row === row
          const pointers = step.col !== null && step.col !== undefined && (active || (row === 0 && step.phase !== 'done'))
            ? [{ id: 'col', label: 'col', index: step.col, tone: active ? 'primary' : 'info' }]
            : []
          const marks = [
            ...Array.from({ length: prefixLength }, (_, index) => ({ index, tone: 'success' })),
            ...(mismatchRow === row && step.col !== null ? [{ index: step.col, tone: 'danger' }] : []),
          ]
          return <div key={row} className={`lcp-row${row === 0 ? ' lcp-row--base' : ''}`}>
            <span className="lcp-row-label">strs[{row}]</span>
            {word.length === 0
              ? <span className="lcp-empty">empty</span>
              : <PointerRail title={`strs[${row}] · column`} values={[...word]} pointers={pointers} marks={marks} cellWidth={30} />}
          </div>
        })}
      </div>
    </section>

    <section aria-label="Confirmed prefix">
      <h4>Confirmed prefix</h4>
      <div className="lcp-prefix">
        <span className="lcp-prefix-value">{step.prefix ? `"${step.prefix}"` : '—'}</span>
        <span className="lcp-prefix-length">length {prefixLength}</span>
      </div>
      {step.ch !== null && step.ch !== undefined && step.row !== null && step.row !== undefined && step.phase !== 'done' && (
        <p className="lcp-compare">
          candidate '{step.ch}' vs strs[{step.row}][{step.col}]{step.rowChar !== undefined && step.rowChar !== null ? ` = '${step.rowChar}'` : ''}
        </p>
      )}
    </section>

    <style>{`
      .lcp-scene{display:flex;flex-direction:column;gap:12px}
      .lcp-scene h4{margin:0 0 6px;font-size:12px}
      .lcp-rows{display:flex;flex-direction:column;gap:6px;max-height:320px;overflow:auto}
      .lcp-row{display:flex;align-items:center;gap:8px;min-width:0}
      .lcp-row--base .lcp-row-label{font-weight:700}
      .lcp-row-label{width:64px;flex:none;font-size:12px;font-family:monospace;color:var(--text-muted)}
      .lcp-empty{font-size:12px;color:var(--text-muted)}
      .lcp-prefix{display:flex;align-items:baseline;gap:12px;padding:8px;border:1px solid #86efac;border-radius:6px;background:#f0fdf4;color:#0f172a;}
      .lcp-prefix-value{font-family:monospace;font-size:16px;font-weight:700;color:#15803d}
      .lcp-prefix-length{font-size:12px;color:var(--text-muted)}
      .lcp-compare{margin:6px 0 0;font-size:12px;font-family:monospace}
    `}</style>
  </div>
}

// Visual for rejection sampling: the 7 by 7 grid of rand7 pairs, the accepted block of 40, and the tally.
const CELL_COLORS = ['#fde68a', '#fcd34d', '#bbf7d0', '#86efac', '#a5f3fc', '#7dd3fc', '#c4b5fd', '#f0abfc', '#fda4af', '#fdba74']

export default function Problem470Scene({ run, step }) {
  const row = step.row
  const col = step.col
  const idx = step.idx
  const tally = step.tally ?? new Array(10).fill(0)
  const total = tally.reduce((sum, value) => sum + value, 0)
  const maxCount = Math.max(1, ...tally)

  return (
    <div className="r10-scene">
      <section aria-label="Pair grid">
        <h4>rand7 pairs: row × column → index (accepted 1 to 40)</h4>
        <div className="r10-grid">
          {Array.from({ length: 49 }, (_, cell) => {
            const r = Math.floor(cell / 7) + 1
            const c = (cell % 7) + 1
            const cellIdx = (r - 1) * 7 + c
            const accepted = cellIdx <= 40
            const value = accepted ? ((cellIdx - 1) % 10) + 1 : null
            const current = r === row && c === col
            const cls = [
              'r10-cell',
              accepted ? 'r10-cell--accepted' : 'r10-cell--rejected',
              current ? 'r10-cell--current' : '',
            ].join(' ')
            return (
              <span key={cell} className={cls}
                style={accepted ? { background: CELL_COLORS[value - 1] } : undefined}>
                <small>{cellIdx}</small>{accepted ? value : 'x'}
              </span>
            )
          })}
        </div>
        <p className="r10-note">Current pair: {row ?? '–'} × {col ?? '–'} → index {idx ?? '–'}. Cells marked x are rejected and redrawn.</p>
      </section>

      <section aria-label="Tally of accepted values">
        <h4>Accepted outputs so far ({total})</h4>
        <div className="r10-tally">
          {tally.map((count, index) => (
            <div key={index} className="r10-bar">
              <span>{index + 1}</span>
              <div className="r10-bar__track"><div className="r10-bar__fill" style={{ width: `${(count / maxCount) * 100}%` }} /></div>
              <b>{count}</b>
            </div>
          ))}
        </div>
      </section>

      <p role="status" className="r10-message">{step.message}</p>

      <style>{`
        .r10-scene{display:flex;flex-direction:column;gap:12px}
        .r10-scene h4{margin:0 0 6px;font-size:12px}
        .r10-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}
        .r10-cell{display:flex;flex-direction:column;align-items:center;padding:4px 2px;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-size:12px;font-weight:700}
        .r10-cell small{font-size:9px;font-weight:400;color:var(--text-muted)}
        .r10-cell--rejected{background:var(--surface2);color:var(--text-muted)}
        .r10-cell--current{outline:3px solid #dc2626;outline-offset:1px}
        .r10-note{font-size:12px;color:var(--text-muted);margin:6px 0 0}
        .r10-tally{display:flex;flex-direction:column;gap:4px}
        .r10-bar{display:grid;grid-template-columns:24px 1fr 24px;align-items:center;gap:6px;font-size:12px}
        .r10-bar__track{height:10px;border-radius:4px;background:var(--surface2);overflow:hidden}
        .r10-bar__fill{height:100%;background:#0ea5e9}
        .r10-message{font-size:12px;margin:0;padding:8px;border-radius:4px;background:var(--surface)}
      `}</style>
    </div>
  )
}

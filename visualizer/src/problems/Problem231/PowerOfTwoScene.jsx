// Unique scene for Problem 231: n and n - 1 as bit rows, then the AND row filled
// one bit at a time, from the highest bit down. The highlighted column is the bit
// being combined in the current step.
export default function PowerOfTwoScene({ run, step }) {
  const n = step.n
  const width = step.width
  const bits = (value) => value.toString(2).padStart(width, '0').split('')
  const highlight = step.bit >= 0 ? width - 1 - step.bit : -1
  const resultClass = step.result === true ? 'p2-banner p2-banner--true' : step.result === false ? 'p2-banner p2-banner--false' : ''
  const showMinus = step.m !== null
  const showAnd = step.phase === 'and-bit' || step.phase === 'result'

  return <div className="p2-scene">
    <div className="p2-insight">
      A power of two has exactly <strong>one set bit</strong>. Subtracting 1 flips that bit and every bit below it, so <code>n &amp; (n-1)</code> is <code>0</code> exactly when <em>n</em> is a power of two.
    </div>
    {n <= 0 ? <p className="p2-note">n = {n} is not positive, so the bit work is skipped.</p> : <div className="p2-panel" aria-label="Bit-by-bit AND">
      <div className="p2-label">Bit-by-bit AND (highest bit on the left)</div>
      <BitRow label={`n = ${n}`} cells={bits(n)} highlight={highlight} tone="n" />
      {showMinus && <BitRow label={`n-1 = ${step.m}`} cells={bits(step.m)} highlight={highlight} tone="m" />}
      {showAnd && <>
        <div className="p2-divider" />
        <BitRow label="AND" cells={Array.from({ length: width }, (_, c) => (step.andBits[c] === null || step.andBits[c] === undefined ? '·' : String(step.andBits[c])))}
          highlight={highlight} tone="and" />
      </>}
      <div className="p2-index" aria-hidden="true">
        {Array.from({ length: width }, (_, c) => <span key={c} className={c === highlight ? 'p2-index--active' : ''}>{width - 1 - c}</span>)}
      </div>
    </div>}
    <div className="p2-trackers">
      <div className="p2-tracker"><span>n</span><strong>{n}</strong></div>
      <div className="p2-tracker"><span>n &amp; (n-1)</span><strong>{step.andValue === null ? '—' : step.andValue}</strong></div>
      <div className="p2-tracker"><span>result</span><strong>{step.result === null ? '—' : step.result ? 'True' : 'False'}</strong></div>
    </div>
    {resultClass && <div className={resultClass} role="status">
      {step.result === false && step.phase === 'early-false' ? `n = ${n} is at most 0: false` : step.result ? `${n} = 2^${Math.round(Math.log2(n))}: a power of two` : `${n} is not a power of two`}
    </div>}
    <style>{`
      .p2-scene{display:flex;flex-direction:column;gap:12px}
      .p2-insight{padding:10px 14px;border:1px solid var(--code-line,#cbd5e1);border-left:4px solid #89b4fa;border-radius:8px;font-size:13px;line-height:1.5}
      .p2-insight code{padding:1px 5px;border-radius:4px;background:#f3f4f6;color:#0f172a;}
      .p2-note{margin:0;font-size:13px}
      .p2-panel{display:flex;flex-direction:column;gap:6px;padding:12px;border:1px solid var(--code-line,#cbd5e1);border-radius:10px}
      .p2-label{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--text-muted,#64748b);margin-bottom:4px}
      .p2-row{display:flex;align-items:center;gap:10px}
      .p2-row-label{min-width:90px;text-align:right;font-size:11px;font-weight:700;color:var(--text-muted,#64748b);flex-shrink:0}
      .p2-cells{display:flex;flex-wrap:wrap;gap:3px}
      .p2-cell{width:26px;height:30px;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;border-radius:5px;border:1px solid #cbd5e1;background:#f8fafc;color:#64748b;transition:background .2s,border-color .2s}
      .p2-cell--n1{background:#dbeafe;color:#1e40af;border-color:#60a5fa}
      .p2-cell--m1{background:#fef3c7;color:#92400e;border-color:#f59e0b}
      .p2-cell--and1{background:#fee2e2;color:#991b1b;border-color:#f87171}
      .p2-cell--and0{background:#dcfce7;color:#166534;border-color:#4ade80}
      .p2-cell--hit{box-shadow:0 0 0 2px #7c3aed;border-color:#7c3aed}
      .p2-divider{height:1px;background:var(--code-line,#cbd5e1);margin:4px 0 4px 100px}
      .p2-index{display:flex;gap:3px;padding-left:100px}
      .p2-index span{width:26px;text-align:center;font-size:9px;color:var(--text-muted,#64748b)}
      .p2-index--active{color:#7c3aed!important;font-weight:700}
      .p2-trackers{display:flex;gap:10px}
      .p2-tracker{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 8px;border:1px solid var(--code-line,#cbd5e1);border-radius:8px}
      .p2-tracker span{font-size:11px;font-weight:700;text-transform:uppercase;color:var(--text-muted,#64748b)}
      .p2-tracker strong{font-size:20px;font-variant-numeric:tabular-nums}
      .p2-banner{padding:12px 16px;border-radius:8px;font-size:14px;font-weight:700;text-align:center;border:2px solid}
      .p2-banner--true{background:#f0fdf4;border-color:#4ade80;color:#166534}
      .p2-banner--false{background:#fef2f2;border-color:#f87171;color:#991b1b}
    `}</style>
  </div>
}

function BitRow({ label, cells, highlight, tone }) {
  const cellClass = (cell, c) => {
    const parts = ['p2-cell']
    if (tone === 'n') parts.push(cell === '1' ? 'p2-cell--n1' : '')
    if (tone === 'm') parts.push(cell === '1' ? 'p2-cell--m1' : '')
    if (tone === 'and') parts.push(cell === '1' ? 'p2-cell--and1' : cell === '0' ? 'p2-cell--and0' : '')
    if (c === highlight) parts.push('p2-cell--hit')
    return parts.filter(Boolean).join(' ')
  }
  return <div className="p2-row">
    <span className="p2-row-label">{label}</span>
    <div className="p2-cells">
      {cells.map((cell, c) => <div key={c} className={cellClass(cell, c)}>{cell}</div>)}
    </div>
  </div>
}

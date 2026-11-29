// Unique scene for Problem 76: the string as tiles, the sliding window bracket,
// and a per-character table comparing have against need. Reads only the frame it is given.
export default function MinimumWindowSubstringScene({ run, step }) {
  const { s, t } = run.input
  const chars = Object.keys(step.need)
  const inWindow = index => step.left <= index && index <= step.right
  const bestRange = step.best ? index => index >= step.best.start && index <= step.best.end : () => false

  return <div className="mws76-scene">
    <div className="mws76-string" aria-label="String s with the current window">
      {[...s].map((ch, index) => {
        const classes = ['mws76-tile']
        if (inWindow(index)) classes.push('mws76-tile--window')
        if (index === step.right) classes.push('mws76-tile--right')
        if (index === step.left && step.right >= step.left) classes.push('mws76-tile--left')
        if (bestRange(index)) classes.push('mws76-tile--best')
        return <div key={index} className="mws76-column">
          <span className="mws76-mark">{index === step.left && step.right >= step.left ? 'L' : ''}{index === step.right ? 'R' : ''}</span>
          <span className={classes.join(' ')}>{ch}</span>
        </div>
      })}
    </div>

    <div className="mws76-metrics">
      <span>Requirements met: <strong>{step.formed}</strong> of {step.required}</span>
      <span>Window: {step.left <= step.right ? `[${step.left}, ${step.right}]` : 'empty'}</span>
      <span>Best: {step.best ? `"${step.best.value}" (length ${step.best.length})` : 'none yet'}</span>
    </div>

    <table className="mws76-table">
      <caption>Characters required by t</caption>
      <thead><tr><th scope="col">Char</th><th scope="col">Need</th><th scope="col">Have in window</th><th scope="col">Status</th></tr></thead>
      <tbody>
        {chars.length === 0 ? <tr><td colSpan={4}>t is empty</td></tr> : chars.map(ch => {
          const have = step.have[ch] || 0
          const met = have >= step.need[ch]
          return <tr key={ch} className={met ? 'mws76-row--met' : 'mws76-row--short'}>
            <td>{ch}</td><td>{step.need[ch]}</td><td>{have}</td><td>{met ? 'met' : `short by ${step.need[ch] - have}`}</td>
          </tr>
        })}
      </tbody>
    </table>

    <style>{`
      .mws76-scene{display:flex;flex-direction:column;gap:12px}
      .mws76-string{display:flex;gap:4px;overflow-x:auto;padding:4px 2px}
      .mws76-column{display:flex;flex-direction:column;align-items:center;min-width:26px}
      .mws76-mark{font-size:11px;font-weight:700;color:#1d4ed8;min-height:14px}
      .mws76-tile{width:26px;height:30px;display:flex;align-items:center;justify-content:center;border-radius:4px;border:1px solid var(--border);font-family:monospace;font-weight:700;color:#111827;background:#f9fafb}
      .mws76-tile--window{background:#dbeafe;border-color:#2563eb;color:#0f172a;}
      .mws76-tile--left{border:2px solid #1d4ed8}
      .mws76-tile--right{border:2px solid #0ea5e9}
      .mws76-tile--best{background:#bbf7d0;border-color:#15803d;color:#0f172a;}
      .mws76-metrics{display:flex;flex-wrap:wrap;gap:12px;font-size:12px}
      .mws76-table{border-collapse:collapse;font-size:12px}
      .mws76-table th,.mws76-table td{padding:3px 8px;border:1px solid var(--border);text-align:left}
      .mws76-table caption{text-align:left;font-size:12px;margin-bottom:4px}
      .mws76-row--met td:last-child{color:#15803d;font-weight:700}
      .mws76-row--short td:last-child{color:#b45309}
    `}</style>
  </div>
}

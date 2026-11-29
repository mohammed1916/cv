// Result chips in visit order, plus the children row of the current prefix (taken, cut by n, or not yet tried).
const CSS = `
  .lex-scene { display: flex; flex-direction: column; gap: 12px; padding: 12px; }
  .lex-label { font-size: 11px; font-weight: 600; color: var(--text-muted); }
  .lex-chips { display: flex; flex-wrap: wrap; gap: 4px; min-height: 30px; }
  .lex-chip { padding: 4px 8px; border-radius: 4px; border: 1px solid #86efac; background: #f0fdf4; color: #15803d; font-family: monospace; font-size: 12px; font-weight: 600; }
  .lex-chip--new { border: 2px solid #22c55e; background: #bbf7d0; color:#0f172a; }
  .lex-children { display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); gap: 4px; }
  .lex-child { padding: 6px 2px; border-radius: 4px; border: 1px solid var(--border); font-family: monospace; font-size: 11px; text-align: center; background: var(--surface2); }
  .lex-child--next { border: 2px solid #2563eb; background: #dbeafe; color: #1e3a8a; }
  .lex-child--cut { background: #fee2e2; color: #991b1b; text-decoration: line-through; }
  .lex-child--taken { background: #dcfce7; color: #166534; }
  .lex-note { font-size: 11px; color: var(--text-muted); }
`

export default function LexicographicalNumbersScene({ step }) {
  const { n, num, child, depth, result, phase } = step
  const current = result.length > 0 ? result[result.length - 1] : null
  const visible = result.slice(-40)
  const prefix = num !== null && num !== undefined ? num : null
  const childRow = prefix !== null && phase !== 'init' && phase !== 'complete' ? Array.from({ length: 10 }, (_, digit) => prefix * 10 + digit) : []
  return (
    <div className="lex-scene">
      <style>{CSS}</style>
      <div className="lex-label">Result so far (bound n = {n}; newest outlined){result.length > 40 ? ' - last 40 shown' : ''}</div>
      <div className="lex-chips">
        {result.length === 0 && <span className="lex-note">Nothing recorded yet.</span>}
        {visible.map((value, index) => (
          <span key={`${result.length - visible.length + index}-${value}`}
            className={`lex-chip${value === current && phase === 'visit' ? ' lex-chip--new' : ''}`}>{value}</span>
        ))}
      </div>
      {childRow.length > 0 && (
        <div>
          <div className="lex-label">Children of {prefix} (depth {depth}): next digit to try is outlined</div>
          <div className="lex-children">
            {childRow.map(value => {
              const classes = ['lex-child']
              if (value > n) classes.push('lex-child--cut')
              else if (value === child && (phase === 'descend' || phase === 'break' || phase === 'start')) classes.push('lex-child--next')
              else if (result.includes(value)) classes.push('lex-child--taken')
              return <span key={value} className={classes.join(' ')}>{value}</span>
            })}
          </div>
          <div className="lex-note">Struck-through children exceed n, so the loop stops there.</div>
        </div>
      )}
      {phase === 'start' && num !== null && child === null && <div className="lex-note">Roots 1 to 9 are the only starting points.</div>}
    </div>
  )
}

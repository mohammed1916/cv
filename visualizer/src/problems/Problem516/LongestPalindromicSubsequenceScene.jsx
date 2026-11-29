// Unique scene for Problem 516: the string with the active s[i..j] range and the DP table.
// It reads only the frame it is given, so seeking backward needs no history.
export default function LongestPalindromicSubsequenceScene({ run, step }) {
  const s = run.input
  const n = s.length
  const inRange = idx => step.i >= 0 && idx >= step.i && idx <= step.j
  const activeCell = (row, col) => step.i === row && step.j === col && step.phase !== 'done'

  return <div className="lps-scene">
    <section aria-label="String">
      <h4>s = "{s}"</h4>
      <div className="lps-chars">
        {[...s].map((char, idx) => <span key={idx} className={`lps-char${inRange(idx) ? ' lps-char--range' : ''}`}>
          <b>{char}</b><small>{idx}</small>
        </span>)}
      </div>
      {step.i >= 0 && <p className="lps-note">Active substring: s[{step.i}..{step.j}] (length {step.j - step.i + 1})</p>}
    </section>
    <section aria-label="DP table">
      <h4>DP table: dp[i][j] for i ≤ j</h4>
      <div className="lps-scroll">
        <table className="lps-table">
          <tbody>
            {step.dp.map((row, i) => <tr key={`r-${i}`}>
              <th>{s[i]}</th>
              {row.map((value, j) => <td key={`c-${i}-${j}`}
                className={[activeCell(i, j) ? 'lps-cell--active' : '', i > j ? 'lps-cell--lower' : '', step.phase === 'done' && i === 0 && j === n - 1 ? 'lps-cell--answer' : ''].join(' ').trim()}>
                {i <= j ? value : '·'}
              </td>)}
            </tr>)}
          </tbody>
        </table>
      </div>
    </section>
    <section aria-label="Result">
      <h4>dp[0][{n - 1}] (the answer once complete)</h4>
      <div className="lps-result">{step.phase === 'done' ? run.result : step.dp[0][n - 1]}</div>
    </section>
    <style>{`
      .lps-scene{display:flex;flex-direction:column;gap:12px}
      .lps-scene h4{margin:0 0 6px;font-size:12px}
      .lps-chars{display:flex;gap:4px;flex-wrap:wrap}
      .lps-char{display:flex;flex-direction:column;align-items:center;padding:4px 8px;border:2px solid var(--border);border-radius:4px;background:var(--surface2)}
      .lps-char b{font-family:monospace;font-size:15px}
      .lps-char small{font-size:10px;color:var(--text-muted)}
      .lps-char--range{background:#fef08a;border-color:#f59e0b;color:#0f172a;}
      .lps-note{font-size:12px;margin:6px 0 0}
      .lps-scroll{overflow-x:auto}
      .lps-table{border-collapse:collapse;font-size:11px}
      .lps-table th{padding:4px;border:1px solid #e5e7eb;background:#f3f4f6;color:#111827}
      .lps-table td{padding:5px;min-width:22px;text-align:center;border:1px solid #e5e7eb;color:#111827}
      .lps-cell--lower{background:#f9fafb;color:#9ca3af}
      .lps-cell--active{background:#fef08a;font-weight:700;color:#0f172a;}
      .lps-cell--answer{background:#fcd34d;font-weight:700;border:2px solid #b45309;color:#0f172a;}
      .lps-result{font-size:24px;font-weight:700;color:#a36907;text-align:center;padding:8px;border:2px solid #f59e0b;border-radius:6px;background:#fef3c7}
    `}</style>
  </div>
}

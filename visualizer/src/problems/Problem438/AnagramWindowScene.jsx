// Unique scene for Problem 438: the text as a strip with the live fixed-size window,
// and the window letter counts set beside the pattern counts.
export default function AnagramWindowScene({ run, step }) {
  const { s, p } = run.input
  const m = p.length
  const windowStart = step.r === null ? null : Math.max(0, step.r - m + 1)
  const inWindow = index => step.r !== null && index >= windowStart && index <= step.r
  const matchStarts = new Set(step.result)
  return <div className="aw-scene">
    <section aria-label="Text with window">
      <h4>Text s (window length {m})</h4>
      <div className="aw-strip">
        {[...s].map((letter, index) => {
          const cls = ['aw-cell',
            inWindow(index) ? 'aw-cell--window' : '',
            step.r === index ? 'aw-cell--edge' : '',
            step.leaving && step.r !== null && index === step.r - m && step.phase === 'shrink' ? 'aw-cell--leaving' : '',
            matchStarts.has(index) && index + m - 1 <= (step.r ?? -1) ? 'aw-cell--found' : '',
          ].join(' ')
          return <span key={index} className={cls}><small>{index}</small>{letter}</span>
        })}
      </div>
      <p className="aw-note">{step.r === null ? 'Window not started.' : `Window [${windowStart}, ${step.r}]${step.entering ? ` · added '${step.entering}'` : ''}${step.leaving ? ` · removed '${step.leaving}'` : ''}`}</p>
    </section>
    <section aria-label="Letter counts">
      <h4>Letter counts: pattern vs window</h4>
      <table className="aw-table">
        <thead><tr><th>Letter</th><th>Pattern p</th><th>Window</th></tr></thead>
        <tbody>
          {step.needCounts.map(({ letter, count }, index) => {
            const have = step.windowCounts[index].count
            return <tr key={letter} className={have === count ? 'aw-row--ok' : 'aw-row--off'}>
              <td>{letter}</td><td>{count}</td><td>{have}</td>
            </tr>
          })}
        </tbody>
      </table>
      <p className="aw-note">{step.phase === 'match' ? 'Counts equal: anagram found.' : step.phase === 'compare' ? 'Counts differ: keep sliding.' : ''}</p>
    </section>
    <section aria-label="Start indices found">
      <h4>Starts found ({step.result.length})</h4>
      <div className="aw-found">
        {step.result.length === 0 ? <span className="aw-empty">none yet</span>
          : step.result.map(start => <span key={start} className="aw-chip">{start}</span>)}
      </div>
    </section>
    <style>{`
      .aw-scene{display:flex;flex-direction:column;gap:12px}
      .aw-scene h4{margin:0 0 6px;font-size:12px}
      .aw-strip{display:flex;gap:3px;flex-wrap:wrap}
      .aw-cell{min-width:24px;padding:4px 4px 2px;border:1px solid var(--border);border-radius:4px;text-align:center;font-family:monospace;font-size:14px;background:var(--surface);position:relative}
      .aw-cell small{display:block;font-size:9px;color:var(--text-muted)}
      .aw-cell--window{background:#e0f2fe;border-color:#0284c7;color:#0f172a;}
      .aw-cell--edge{outline:2px solid #b45309}
      .aw-cell--leaving{background:#fee2e2;border-color:#dc2626;color:#0f172a;}
      .aw-cell--found{background:#bbf7d0;color:#0f172a;}
      .aw-table{border-collapse:collapse;font-size:12px}
      .aw-table th,.aw-table td{border:1px solid var(--border);padding:2px 8px;text-align:center}
      .aw-row--ok td{background:#dcfce7;color:#0f172a;}
      .aw-row--off td{background:transparent}
      .aw-chip{display:inline-block;margin:2px;padding:2px 8px;border-radius:999px;background:#bbf7d0;font-size:12px;color:#0f172a;}
      .aw-note,.aw-empty{font-size:12px;color:var(--text-muted);margin:4px 0}
      .aw-found{display:flex;flex-wrap:wrap}
    `}</style>
  </div>
}

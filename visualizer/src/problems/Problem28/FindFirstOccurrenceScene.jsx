// Unique scene for Problem 28: the haystack with the active window, the needle aligned under the
// window, and the character-by-character comparison. Each state is also written as text.
const CELL = 26

export default function FindFirstOccurrenceScene({ run, step }) {
  const { haystack, needle } = run.input
  const { i, j, matched } = step
  const inWindow = index => i !== null && index >= i && index < i + needle.length
  return <div className="ffo-scene">
    <p className="ffo-status">{i === null ? 'No window active yet.' : `Window start i = ${i}${j !== null ? `, comparing needle[${j}]` : ''}`}</p>
    <section aria-label="Haystack">
      <h4>Haystack</h4>
      <ol className="ffo-row">
        {[...haystack].map((char, index) => {
          const compared = i !== null && j !== null && index === i + j
          const cls = ['ffo-cell', inWindow(index) ? 'ffo-cell--window' : '', compared ? (step.phase === 'mismatch' ? 'ffo-cell--bad' : 'ffo-cell--current') : ''].join(' ')
          return <li key={index} className={cls.trim()}><span className="ffo-index">{index}</span><strong>{char}</strong></li>
        })}
      </ol>
    </section>
    <section aria-label="Needle aligned to window">
      <h4>Needle (aligned to window)</h4>
      <ol className="ffo-row" style={{ paddingLeft: (i ?? 0) * CELL }}>
        {[...needle].map((char, index) => {
          const ok = i !== null && index < matched
          const cls = ['ffo-cell', 'ffo-cell--needle', ok ? 'ffo-cell--ok' : '', j === index ? 'ffo-cell--current' : ''].join(' ')
          return <li key={index} className={cls.trim()}><span className="ffo-index">{index}</span><strong>{char}</strong></li>
        })}
      </ol>
    </section>
    {step.phase === 'done' && <p className="ffo-result" role="status">Return {step.result}</p>}
    <style>{`
      .ffo-scene{display:flex;flex-direction:column;gap:10px}
      .ffo-scene h4{margin:0 0 6px;font-size:12px}
      .ffo-status{margin:0;font-size:12px}
      .ffo-row{display:flex;flex-wrap:wrap;gap:2px;list-style:none;margin:0;padding:0}
      .ffo-cell{display:flex;flex-direction:column;align-items:center;width:24px;padding:4px 0;border:1px solid var(--border);border-radius:4px;background:var(--surface)}
      .ffo-cell strong{font-size:13px}
      .ffo-cell--window{background:#e0e7ff;border-color:#6366f1;color:#0f172a;}
      .ffo-cell--needle{background:#f3f4f6;color:#0f172a;}
      .ffo-cell--ok{background:#dcfce7;border-color:#22c55e;color:#0f172a;}
      .ffo-cell--current{outline:2px solid #f59e0b}
      .ffo-cell--bad{background:#fee2e2;border-color:#ef4444;color:#0f172a;}
      .ffo-index{font-size:9px;color:var(--text-muted)}
      .ffo-result{margin:0;font-size:12px;font-weight:700;color:#15803d}
    `}</style>
  </div>
}

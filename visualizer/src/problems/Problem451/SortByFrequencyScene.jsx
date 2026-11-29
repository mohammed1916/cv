// Unique scene for Problem 451: input characters, the running tally, the ordered blocks and the growing result.
// It reads only the frame it is given, so seeking backward needs no history.
export default function SortByFrequencyScene({ run, step }) {
  const chars = [...run.input]
  const reading = step.phase === 'counting' ? step.index - 1 : -1
  return <div className="sf-scene">
    <section aria-label="Input characters">
      <h4>Input</h4>
      <div className="sf-chars">
        {chars.map((ch, i) => <span key={i}
          className={`sf-char${i === reading ? ' sf-char--current' : ''}${i < step.index ? ' sf-char--read' : ''}`}>{ch}</span>)}
      </div>
    </section>
    <section aria-label="Frequency tally">
      <h4>Tally ({step.tally.length} distinct)</h4>
      <div className="sf-tally">
        {step.tally.length === 0 ? <span className="sf-empty">empty</span>
          : step.tally.map(([ch, n]) => <div key={ch}
            className={`sf-count${ch === step.currentChar ? ' sf-count--current' : ''}`}>
            <b>'{ch}'</b><span>{n}</span>
          </div>)}
      </div>
    </section>
    <section aria-label="Ordered blocks">
      <h4>Blocks by count (descending)</h4>
      <div className="sf-blocks">
        {step.order === null ? <span className="sf-empty">not ordered yet</span>
          : step.order.map(([ch, n], i) => <span key={ch}
            className={`sf-block${i < step.emitted ? ' sf-block--emitted' : ''}${i === step.emitted - 1 ? ' sf-block--latest' : ''}`}>
            {ch.repeat(n)}<small>{i < step.emitted ? 'emitted' : 'waiting'}</small>
          </span>)}
      </div>
    </section>
    <section aria-label="Result so far">
      <h4>Result</h4>
      <code className="sf-result">{step.result || '—'}</code>
    </section>
    <style>{`
      .sf-scene{display:flex;flex-direction:column;gap:12px}
      .sf-scene h4{margin:0 0 6px;font-size:12px}
      .sf-chars,.sf-tally,.sf-blocks{display:flex;gap:6px;flex-wrap:wrap;min-height:34px}
      .sf-char{padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-size:12px}
      .sf-char--read{background:#e0f2fe;color:#0f172a;}
      .sf-char--current{background:#fef08a;border-color:#eab308;font-weight:700;color:#0f172a;}
      .sf-count{display:flex;gap:8px;justify-content:space-between;min-width:56px;padding:6px 10px;border:1px solid #0ea5e9;border-radius:4px;background:#e0f2fe;color:#0c4a6e;font-size:12px}
      .sf-count--current{background:#fef08a;border-color:#eab308;color:#713f12}
      .sf-block{display:flex;flex-direction:column;align-items:center;padding:6px 10px;border:1px solid #cbd5e1;border-radius:6px;background:#f8fafc;color:#334155;font-family:monospace;font-weight:700;font-size:12px}
      .sf-block small{font-size:10px;font-weight:500}
      .sf-block--emitted{border-color:#22c55e;background:#dcfce7;color:#15803d}
      .sf-block--latest{border-width:2px;background:#86efac;color:#0f172a;}
      .sf-result{display:block;padding:8px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-weight:700;word-break:break-all;min-height:34px}
      .sf-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}

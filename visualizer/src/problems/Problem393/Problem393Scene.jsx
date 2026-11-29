// Unique scene for Problem 393: each byte as a bit row, with the owed continuation count.
// It reads only the frame it is given, so seeking backward needs no history.
export default function Problem393Scene({ run, step }) {
  const bytes = run.input
  const current = step.index
  const processedUpTo = step.phase === 'done' ? bytes.length : current
  const statusText = step.status === 'valid' ? 'Valid UTF-8' : step.status === 'invalid' ? 'Invalid UTF-8' : 'Checking'
  return <div className="utf8-scene">
    <section aria-label="Bytes">
      <h4>Bytes (bit pattern)</h4>
      <div className="utf8-bytes">
        {bytes.map((value, index) => {
          const bits = (value & 0xff).toString(2).padStart(8, '0')
          const isCurrent = index === current
          const isDone = index < processedUpTo
          return <div key={index} className={`utf8-byte${isCurrent ? ' utf8-byte--current' : ''}${isDone ? ' utf8-byte--done' : ''}`}>
            <span className="utf8-index">[{index}] {value}</span>
            <span className="utf8-bits" aria-label={`bits ${bits}`}>
              {[...bits].map((bit, position) => <b key={position} className={position < 1 && bit === '0' ? 'bit-lead' : ''}>{bit}</b>)}
            </span>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Counters">
      <div className="utf8-counters">
        <div><span>Continuation bytes owed</span><strong>{step.remaining}</strong></div>
        <div><span>Characters completed</span><strong>{step.characters}</strong></div>
        <div className={`utf8-status utf8-status--${step.status}`}><span>Status</span><strong>{statusText}</strong></div>
      </div>
    </section>
    <style>{`
      .utf8-scene{display:flex;flex-direction:column;gap:12px}
      .utf8-scene h4{margin:0 0 6px;font-size:12px}
      .utf8-bytes{display:flex;flex-direction:column;gap:6px}
      .utf8-byte{display:flex;flex-direction:column;gap:4px;padding:6px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2)}
      .utf8-byte--done{background:#10b98122}
      .utf8-byte--current{border:2px solid #f59e0b;background:#fef3c7;color:#111827}
      .utf8-index{font:600 12px monospace}
      .utf8-bits{display:flex;gap:3px;font:700 13px monospace}
      .utf8-bits b{width:16px;text-align:center;border-radius:3px;background:#f3f4f6;color:#111827}
      .utf8-bits b.bit-lead{background:#dbeafe;color:#0f172a;}
      .utf8-counters{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px}
      .utf8-counters div{padding:8px;border-radius:6px;border:1px solid var(--border);display:flex;flex-direction:column;gap:4px;font-size:12px}
      .utf8-counters strong{font-size:18px}
      .utf8-status--valid{background:#dcfce7;color:#0f172a;}
      .utf8-status--invalid{background:#fee2e2;color:#0f172a;}
    `}</style>
  </div>
}

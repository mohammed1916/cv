// Unique scene for Problem 22: the prefix being built, the open and close counts against n,
// and the answers recorded so far. Results are read as a prefix of the final list, using
// step.found, so the scene never shows an answer that has not been reached yet.
export default function GenerateParenthesesScene({ run, step }) {
  const n = step.n
  const shown = run.result.slice(0, step.found)
  const latestIndex = step.latest === null ? -1 : shown.length - 1
  const chars = [...step.current]
  const ruleText = {
    enter: 'Check the prefix length before choosing the next bracket.',
    add_open: `Adding '(' is allowed because open ${step.open} < n.`,
    blocked_open: `'(' is blocked because open ${step.open} = n.`,
    add_close: `Adding ')' is allowed because close ${step.close} < open ${step.open}.`,
    blocked_close: `')' is blocked because close ${step.close} = open ${step.open}.`,
    record: 'Recorded: the prefix has 2n characters.',
    init: 'Start from the empty prefix.',
    done: 'Every branch has been explored.',
  }[step.phase]

  return <div className="gp-scene">
    <h4>Current prefix</h4>
    <div className="gp-prefix" aria-label="Current prefix">
      {chars.length === 0 ? <span className="gp-empty">empty</span>
        : chars.map((char, index) => <span key={index} className={`gp-char gp-char--${char === '(' ? 'open' : 'close'}`}>{char}</span>)}
    </div>
    <div className="gp-counts">
      <Meter label="open" used={step.open} limit={n} />
      <Meter label="close" used={step.close} limit={n} />
      <span>length {step.current.length} of {2 * n}</span>
    </div>
    <p className="gp-rule" role="status">{ruleText}</p>
    <h4>Recorded answers ({shown.length} of {run.result.length})</h4>
    <div className="gp-results" aria-label="Recorded answers">
      {shown.length === 0 ? <span className="gp-empty">none yet</span>
        : shown.map((text, index) => <span key={text} className={`gp-result${index === latestIndex ? ' gp-result--latest' : ''}`}>{text}</span>)}
    </div>
    <style>{`
      .gp-scene{display:flex;flex-direction:column;gap:10px}
      .gp-scene h4{margin:4px 0 2px;font-size:12px}
      .gp-prefix,.gp-results{display:flex;gap:4px;flex-wrap:wrap;min-height:34px;padding:6px;border-radius:4px;background:var(--surface)}
      .gp-char{display:inline-flex;align-items:center;justify-content:center;width:26px;height:30px;border-radius:5px;font-weight:700;font-size:16px}
      .gp-char--open{background:#dbeafe;color:#1e40af;border:1px solid #60a5fa}
      .gp-char--close{background:#fce7f3;color:#9d174d;border:1px solid #f472b6}
      .gp-counts{display:flex;gap:12px;flex-wrap:wrap;align-items:center;font-size:12px}
      .gp-meter{display:inline-flex;align-items:center;gap:6px}
      .gp-meter-track{display:inline-block;width:72px;height:8px;border-radius:4px;background:#e5e7eb;overflow:hidden;color:#0f172a;}
      .gp-meter-fill{display:block;height:100%;background:#7c3aed}
      .gp-rule{margin:0;font-size:13px}
      .gp-result{padding:4px 7px;border:1px solid #c4b5fd;border-radius:4px;background:#f5f3ff;color:#5b21b6;font-family:monospace;font-size:13px}
      .gp-result--latest{border:2px solid #7c3aed;background:#ddd6fe;color:#0f172a;}
      .gp-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}

function Meter({ label, used, limit }) {
  const percent = limit === 0 ? 0 : Math.min(100, (used / limit) * 100)
  return <span className="gp-meter">{label} {used}/{limit}
    <span className="gp-meter-track" aria-hidden="true"><span className="gp-meter-fill" style={{ width: `${percent}%` }} /></span>
  </span>
}

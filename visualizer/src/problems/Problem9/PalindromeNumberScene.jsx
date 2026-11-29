// Unique scene for Problem 9: the x tape and the rev tape side by side, the digit moving between them,
// and the verdict. It reads only the frame and the run, so stepping backward needs no history.
function digitsOf(value) {
  return String(Math.abs(value)).split('')
}

function Tape({ label, value, tone, pointerAt, note }) {
  const digits = digitsOf(value)
  const sign = value < 0 ? '−' : ''
  return <div className={`pn-tape pn-tape--${tone}`}>
    <div className="pn-tape-head"><span>{label}</span><span className="pn-tape-note">{note}</span></div>
    <div className="pn-tape-cells">
      {sign && <span className="pn-sign">{sign}</span>}
      {digits.map((digit, index) => <span key={index} className={`pn-cell${index === pointerAt ? ' pn-cell--active' : ''}`}>
        {digit}
      </span>)}
      {digits.length === 0 && <span className="pn-empty">0</span>}
    </div>
    <div className="pn-tape-value">value {value}</div>
  </div>
}

export default function PalindromeNumberScene({ run, step }) {
  const xDigits = digitsOf(step.x)
  const revDigits = digitsOf(step.rev)
  const history = run.frames.filter(frame => frame.phase === 'advance' && frame.iteration <= step.iteration)
  const verdict = step.answer === null ? 'In progress' : step.answer ? 'Palindrome' : 'Not a palindrome'
  const verdictTone = step.answer === null ? 'neutral' : step.answer ? 'ok' : 'bad'
  const earlyExit = step.phase === 'negative' ? 'Stopped: negative sign' : step.phase === 'trailing_zero' ? 'Stopped: trailing zero' : null
  const sub = step.phase === 'compare' ? 'The loop stopped when x was no longer larger than rev.' : earlyExit ?? 'Watch the last digit of x move into rev.'

  return <div className="pn-scene">
    <div className="pn-verdict">
      <span className={`pn-verdict-value pn-verdict--${verdictTone}`}>{verdict}</span>
      <span className="pn-verdict-sub">{sub}</span>
    </div>

    <div className="pn-flow">
      <Tape label="x" value={step.x} tone="cyan" pointerAt={xDigits.length - 1}
        note={step.phase === 'negative' ? 'stop' : step.phase === 'trailing_zero' ? 'early exit' : `${xDigits.length} digits`} />
      <div className="pn-connector">
        <span className="pn-bubble">{step.digit ?? '·'}</span>
        <span className="pn-connector-label">{step.phase === 'build' || step.phase === 'advance' ? 'moves from x to rev' : 'last digit of x'}</span>
      </div>
      <Tape label="rev" value={step.phase === 'build' ? step.rev : step.rev} tone="green" pointerAt={revDigits.length - 1}
        note={step.phase === 'build' ? `next rev ${step.nextRev}` : step.phase === 'compare' ? 'final compare' : `${revDigits.length} digits`} />
    </div>

    <div className="pn-state">
      <div><span>iteration</span><strong>{step.iteration}</strong></div>
      <div><span>x</span><strong>{step.x}</strong></div>
      <div><span>rev</span><strong>{step.rev}</strong></div>
      <div><span>original</span><strong>{step.original}</strong></div>
    </div>

    {step.phase === 'compare' && <div className="pn-compare">
      even length: x = rev → {String(step.evenMatch)} · odd length: x = rev div 10 → {String(step.oddMatch)}
    </div>}

    <div className="pn-history">
      <span className="pn-history-title">Digits moved so far</span>
      {history.length === 0 ? <span className="pn-empty-text">none yet</span> : history.map(item => <span key={item.iteration} className="pn-history-row">
        #{item.iteration}: digit {item.digit} → x = {item.x}, rev = {item.rev}
      </span>)}
    </div>

    <style>{`
      .pn-scene{display:flex;flex-direction:column;gap:12px}
      .pn-verdict{display:flex;flex-direction:column;gap:2px}
      .pn-verdict-value{font-size:20px;font-weight:700}
      .pn-verdict--ok{color:#15803d}
      .pn-verdict--bad{color:#b91c1c}
      .pn-verdict--neutral{color:var(--text-muted)}
      .pn-verdict-sub{font-size:12px;color:var(--text-muted)}
      .pn-flow{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:8px;align-items:center}
      .pn-tape{padding:8px;border:1px solid var(--border);border-radius:8px}
      .pn-tape--cyan{border-color:#06b6d4}
      .pn-tape--green{border-color:#22c55e}
      .pn-tape-head{display:flex;justify-content:space-between;font-size:12px;color:var(--text-muted)}
      .pn-tape-cells{display:flex;flex-wrap:wrap;gap:4px;min-height:34px;margin:6px 0;align-items:center}
      .pn-cell{min-width:24px;padding:4px 6px;border-radius:4px;background:#f3f4f6;color:#111827;text-align:center;font-weight:600}
      .pn-cell--active{background:#fde68a;outline:2px solid #f59e0b;color:#0f172a;}
      .pn-sign,.pn-empty,.pn-empty-text{color:var(--text-muted);font-size:12px}
      .pn-tape-value{font-size:12px;font-family:monospace}
      .pn-connector{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11px;color:var(--text-muted)}
      .pn-bubble{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:50%;background:#fef3c7;color:#92400e;font-weight:700}
      .pn-state{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;font-size:12px}
      .pn-state div{display:flex;flex-direction:column;align-items:center;padding:6px;border:1px solid var(--border);border-radius:6px}
      .pn-state span{color:var(--text-muted)}
      .pn-compare{font-size:12px;padding:6px 8px;border-radius:6px;background:#eff6ff;color:#1e3a8a}
      .pn-history{display:flex;flex-direction:column;gap:3px;font-size:12px}
      .pn-history-title{color:var(--text-muted)}
      .pn-history-row{font-family:monospace}
    `}</style>
  </div>
}

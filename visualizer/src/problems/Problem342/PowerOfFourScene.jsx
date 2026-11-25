// Unique scene for Problem 342: 32-bit view of n, the even-index mask 0x55555555 and the
// three checks (positive, one set bit, set bit at an even index) with their verdicts.
const BIT_INDEXES = Array.from({ length: 32 }, (_, i) => 31 - i) // most significant first

function Row({ label, bits, highlight }) {
  return <div className="pf-row">
    <span className="pf-label">{label}</span>
    <div className="pf-bits">
      {BIT_INDEXES.map((index, column) => {
        const bit = bits[column]
        const on = bit === '1'
        const hot = highlight ? highlight(index, on) : ''
        return <span key={index} className={`pf-bit${on ? ' pf-bit--on' : ''}${hot ? ` pf-bit--${hot}` : ''}`}>{bit}</span>
      })}
    </div>
  </div>
}

function CheckBadge({ active, passed, label, text }) {
  const state = !active ? 'idle' : passed === null ? 'active' : passed ? 'pass' : 'fail'
  return <li className={`pf-check pf-check--${state}`}>
    <strong>{label}</strong> <span>{text}</span>
  </li>
}

export default function PowerOfFourScene({ run, step }) {
  const n = run.input
  const mask = step.maskBits
  const phase = step.phase
  const positiveDone = phase !== 'init'
  const positivePassed = step.n > 0 ? true : (phase === 'check-positive' || phase === 'result') && step.n <= 0 ? false : null
  const onePassed = step.andResult === null ? null : step.andResult === 0
  const evenPassed = step.evenHit === null || step.evenHit === undefined ? null : step.evenHit
  const hasPowerOfTwo = onePassed === true
  const evenHighlight = (index, on) => (index % 2 === 0 && step.mask && (step.mask >>> index) & 1 ? (on ? 'even-on' : 'even') : '')
  const hot = (index, on) => {
    if (step.andResult !== null && step.andResult !== undefined && (step.andResult >>> index) & 1 && step.andResult !== 0) return 'hit'
    return evenHighlight(index, on)
  }

  return <div className="pf-scene">
    <h3 className="pf-verdict">n = {n} {step.verdict === null ? '' : step.verdict ? '— power of four' : '— not a power of four'}</h3>
    <div className="pf-bitgrid">
      <Row label="n" bits={step.bits} highlight={(index, on) => (on ? 'on' : '')} />
      <Row label="mask 0x55555555" bits={mask} highlight={(index) => (index % 2 === 0 ? 'even' : '')} />
      {step.andResult !== null && step.andResult !== undefined && <Row label="AND result" bits={(step.andResult >>> 0).toString(2).padStart(32, '0')} highlight={hot} />}
    </div>
    <ol className="pf-checks">
      <CheckBadge active={positiveDone} passed={positivePassed} label="1. n > 0" text={step.n > 0 ? 'positive' : 'zero or negative'} />
      <CheckBadge active={step.lowBitCleared !== null} passed={onePassed} label="2. n AND (n-1) = 0" text={step.lowBitCleared === null ? '' : `value ${step.lowBitCleared}`} />
      <CheckBadge active={hasPowerOfTwo && step.evenHit !== null} passed={evenPassed === null ? null : Boolean(step.evenHit)} label="3. set bit at an even index" text={evenPassed === null ? '' : `AND 0x55555555 = ${evenPassed}`} />
    </ol>
    <p className="pf-message">{step.message}</p>
    <style>{`
      .pf-scene{display:flex;flex-direction:column;gap:12px;padding:12px}
      .pf-verdict{margin:0;font-size:15px}
      .pf-bitgrid{display:flex;flex-direction:column;gap:6px;overflow-x:auto}
      .pf-row{display:flex;align-items:center;gap:8px}
      .pf-label{width:130px;flex:none;font-size:12px;color:var(--text-muted);font-family:monospace}
      .pf-bits{display:grid;grid-template-columns:repeat(32,minmax(12px,1fr));gap:1px}
      .pf-bit{font-family:monospace;font-size:11px;text-align:center;padding:2px 0;border-radius:2px;background:var(--surface2);color:var(--text-muted)}
      .pf-bit--on{background:#38bdf8;color:#0f172a;font-weight:700}
      .pf-bit--even{outline:1px dashed #a36907}
      .pf-bit--even-on{background:#fbbf24;color:#0f172a;font-weight:700}
      .pf-bit--hit{background:#22c55e;color:#0f172a;font-weight:700}
      .pf-checks{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
      .pf-check{padding:6px 10px;border:1px solid var(--border);border-radius:6px;font-size:13px;background:var(--surface2)}
      .pf-check--pass{border-color:#22c55e}
      .pf-check--fail{border-color:#ef4444}
      .pf-check--active{border-color:#0ea5e9}
      .pf-message{margin:0;font-size:13px}
    `}</style>
  </div>
}

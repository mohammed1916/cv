// Unique scene for Problem 479: the palindrome built from its left half, the factor
// range, and the divisor sweep. Values are strings in the frame, so they stay exact above 2^53.
// It reads only the frame it is given.
export default function PalindromeFactorScene({ run, step }) {
  const n = step.n
  const lo = step.lo === null ? null : Number(step.lo)
  const hi = step.hi === null ? null : Number(step.hi)
  const d = step.d === null ? null : Number(step.d)
  const fraction = lo !== null && d !== null && hi > lo ? Math.min(1, Math.max(0, (d - lo) / (hi - lo))) : null
  const half = step.h
  const palindrome = step.p
  const mirrored = half === null ? null : [...half].reverse().join('')
  return <div className="pf-scene">
    <section aria-label="Factor range">
      <h4>Factors: {n}-digit numbers</h4>
      {lo !== null && <div className="pf-range">
        <span>{step.lo}</span>
        <div className="pf-track">
          {fraction !== null && step.phase === 'search' && <i style={{ left: `${fraction * 100}%` }} aria-label="Current divisor position" />}
        </div>
        <span>{step.hi}</span>
      </div>}
      <p className="pf-note">Divisor marker: {step.phase === 'search' || step.phase === 'found' ? `d = ${step.d}` : 'not searching yet'}{step.tries ? ` after ${step.tries} tries` : ''}</p>
    </section>
    {palindrome !== null && <section aria-label="Palindrome">
      <h4>Palindrome from left half {half}</h4>
      <div className="pf-digits">
        {[...half].map((digit, index) => <b key={`l${index}`} className="pf-left">{digit}</b>)}
        {[...mirrored].map((digit, index) => <b key={`r${index}`} className="pf-right">{digit}</b>)}
      </div>
      <p className="pf-value">p = {palindrome}</p>
    </section>}
    {step.factor !== null && step.factor !== undefined && <section aria-label="Factor pair">
      <h4>Factor pair</h4>
      <p className="pf-value">{step.factor} × {step.other} = {palindrome}</p>
    </section>}
    <section aria-label="Best answer so far">
      <h4>Result</h4>
      <p className="pf-value">{step.result ?? 'not found yet'}</p>
    </section>
    <style>{`
      .pf-scene{display:flex;flex-direction:column;gap:12px;padding:12px}
      .pf-scene h4{margin:0 0 6px;font-size:12px}
      .pf-range{display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:center;font:600 11px monospace}
      .pf-track{position:relative;height:10px;border-radius:5px;background:var(--surface2);border:1px solid var(--border)}
      .pf-track i{position:absolute;top:-4px;width:4px;height:16px;margin-left:-2px;border-radius:2px;background:#f59e0b}
      .pf-note{margin:4px 0 0;font-size:12px;color:var(--text-muted)}
      .pf-digits{display:flex;gap:3px;flex-wrap:wrap}
      .pf-digits b{width:26px;height:28px;display:inline-flex;align-items:center;justify-content:center;border-radius:4px;font:700 14px monospace}
      .pf-left{background:#dbeafe;color:#1e3a8a;border:2px solid #2563eb}
      .pf-right{background:#f3e8ff;color:#6b21a8;border:2px solid #9333ea}
      .pf-value{margin:0;font:700 15px monospace}
    `}</style>
  </div>
}

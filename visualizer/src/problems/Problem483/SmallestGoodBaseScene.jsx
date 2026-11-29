// Unique scene for Problem 483: n written in the probe base. Ones-only digits mean a good base.
// It reads only the frame it is given, so seeking backward needs no history.
export default function SmallestGoodBaseScene({ run, step }) {
  const n = run.input
  const ratio = step.total != null ? Math.min(1, Number(BigInt(step.total) * 1000n / BigInt(n)) / 1000) : null
  const allOnes = step.digits != null && step.digits.length > 0 && step.digits.every(digit => digit === '1')
  return <div className="gb-scene">
    <section aria-label="Search range">
      <h4>Search for k with m = {step.m ?? '—'} digits, n = {n}</h4>
      <div className="gb-facts">
        <div><b>lower bound</b><span>{step.lo ?? '—'}</span></div>
        <div><b>probe base</b><span>{step.mid ?? '—'}</span></div>
        <div><b>upper bound</b><span>{step.hi ?? '—'}</span></div>
      </div>
    </section>
    <section aria-label="Value compared with n">
      <h4>1 + k + … + k^(m-1) against n</h4>
      <div className="gb-bar" aria-hidden="true">
        <div className={`gb-bar-fill gb-bar-fill--${step.verdict ?? 'none'}`} style={{ width: `${ratio == null ? 0 : ratio * 100}%` }} />
        <div className="gb-bar-mark" />
      </div>
      <p className="gb-note">{step.total != null ? `Total ${step.total} ${step.verdict === 'equal' ? '=' : step.verdict === 'less' ? '<' : '>'} n (${n})` : 'No probe yet.'}</p>
    </section>
    <section aria-label="n in the probe base">
      <h4>n written in base {step.mid ?? '—'}</h4>
      <div className="gb-digits">
        {step.digits ? step.digits.map((digit, index) => <span key={index} className={`gb-digit${digit === '1' ? ' gb-digit--one' : ''}`}>{digit}</span>)
          : <span className="gb-empty">choose a probe first</span>}
      </div>
      {step.digits && <p className="gb-note">{allOnes ? 'Every digit is 1: this base is good.' : 'Some digit is not 1: this base is not good.'}</p>}
    </section>
    {step.result !== null && <p className="gb-result">Smallest good base: <code>{step.result}</code></p>}
    <style>{`
      .gb-scene{display:flex;flex-direction:column;gap:12px}
      .gb-scene h4{margin:0 0 6px;font-size:12px}
      .gb-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
      .gb-facts div{display:flex;flex-direction:column;padding:6px 8px;border:1px solid var(--border);border-radius:6px;font-size:12px;min-width:0}
      .gb-facts b{font-size:11px;font-weight:600;color:var(--text-muted)}
      .gb-facts span{font-family:monospace;font-weight:700;overflow-wrap:anywhere}
      .gb-bar{position:relative;height:18px;border-radius:4px;background:var(--surface);border:1px solid var(--border);overflow:hidden}
      .gb-bar-fill{height:100%;background:#93c5fd;color:#0f172a;}
      .gb-bar-fill--less{background:#fbbf24;color:#0f172a;}
      .gb-bar-fill--greater{background:#f87171}
      .gb-bar-fill--equal{background:#34d399;color:#0f172a;}
      .gb-bar-mark{position:absolute;top:0;right:0;bottom:0;width:2px;background:var(--text)}
      .gb-note{margin:6px 0 0;font-size:11px;color:var(--text-muted)}
      .gb-digits{display:flex;flex-wrap:wrap;gap:4px;padding:6px;border-radius:6px;background:var(--surface);min-height:30px}
      .gb-digit{padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-weight:700}
      .gb-digit--one{border-color:#10b981;background:#ecfdf5;color:#047857}
      .gb-empty{color:var(--text-muted);font-size:12px}
      .gb-result{margin:0;font-size:13px}
      .gb-result code{font-weight:700}
    `}</style>
  </div>
}

// Unique scene for Problem 484: the I/D pattern, the evolving permutation, and the run being reversed.
// It reads only the frame it is given, so seeking backward needs no history.
export default function FindPermutationScene({ run, step }) {
  const s = run.input
  const range = step.from != null && step.to != null ? { from: step.from, to: step.to } : null
  const extendRange = step.phase === 'extend' && step.i != null && step.j != null ? { from: step.i, to: step.j } : null
  return <div className="fp-scene">
    <section aria-label="I and D pattern">
      <h4>Pattern (I = increase, D = decrease)</h4>
      <div className="fp-row">
        {[...s].map((letter, index) => {
          const classes = ['fp-letter', letter === 'D' ? 'fp-letter--d' : 'fp-letter--i']
          if (step.i === index && step.phase !== 'done') classes.push('fp-letter--current')
          if (extendRange && index >= extendRange.from && index < extendRange.to) classes.push('fp-letter--run')
          return <span key={index} className={classes.join(' ')}>{letter}</span>
        })}
      </div>
    </section>
    <section aria-label="Permutation">
      <h4>Permutation (positions 0 to {step.perm.length - 1})</h4>
      <div className="fp-row">
        {step.perm.map((value, index) => {
          const classes = ['fp-value']
          if (range && index >= range.from && index <= range.to) classes.push('fp-value--reversed')
          return <span key={index} className={classes.join(' ')}>{value}</span>
        })}
      </div>
      {range && <p className="fp-note">Reversed positions {range.from} to {range.to}: the descent now reads high to low, and the I ending it stays in place.</p>}
    </section>
    {step.result && <p className="fp-result">Permutation: <code>{step.result.join(' ')}</code></p>}
    <style>{`
      .fp-scene{display:flex;flex-direction:column;gap:12px}
      .fp-scene h4{margin:0 0 6px;font-size:12px}
      .fp-row{display:flex;flex-wrap:wrap;gap:4px;padding:6px;border-radius:6px;background:var(--surface);min-height:34px}
      .fp-letter{width:26px;text-align:center;padding:4px 0;border:2px solid;border-radius:4px;font-weight:700;font-family:monospace}
      .fp-letter--i{border-color:#10b981;color:#047857;background:#ecfdf5}
      .fp-letter--d{border-color:#dc2626;color:#991b1b;background:#fee2e2}
      .fp-letter--current{outline:2px solid #f59e0b}
      .fp-letter--run{box-shadow:0 0 0 2px #fbbf24 inset}
      .fp-value{min-width:30px;text-align:center;padding:6px 8px;border:1px solid #8b5cf6;border-radius:4px;background:#f8f4ff;color:#6d28d9;font-weight:700;font-family:monospace}
      .fp-value--reversed{background:#fde68a;border-color:#f59e0b;color:#92400e}
      .fp-note{margin:6px 0 0;font-size:11px;color:var(--text-muted)}
      .fp-result{margin:0;font-size:13px}
      .fp-result code{font-weight:700}
    `}</style>
  </div>
}

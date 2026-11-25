import DiffBarsView from './DiffBarsView'

// Unique scene for Problem 2333: the difference bars with the probed or chosen threshold, plus the binary-search range.
// It reads only the frame it is given. Bars are drawn for up to 30 pairs (a visual limit).
export default function MinimumSumSquaredDifferenceScene({ run, step }) {
  const threshold = step.phase === 'setup' ? null : step.phase === 'search' ? step.t : step.lo
  const verdict = step.verdict === null || step.verdict === undefined ? '—' : step.verdict ? 'affordable' : 'too expensive'
  return <div className="msd-scene">
    <DiffBarsView diffs={step.diffs} capped={step.capped} t={threshold} at={step.at ?? -1} probing={step.phase === 'search'} />
    <dl className="msd-stats">
      <div><dt>Budget k1 + k2</dt><dd>{run.input.k1 + run.input.k2}</dd></div>
      <div><dt>Search range</dt><dd>[{step.lo}, {step.hi}]</dd></div>
      <div><dt>Threshold</dt><dd>{threshold ?? '—'}</dd></div>
      <div><dt>Operations left</dt><dd>{step.remaining}</dd></div>
      <div><dt>Probe</dt><dd>{verdict}</dd></div>
    </dl>
    <style>{`
      .msd-scene{display:flex;flex-direction:column;gap:10px}
      .msd-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:6px;margin:0;font-size:12px}
      .msd-stats div{padding:6px;border:1px solid var(--border);border-radius:6px}
      .msd-stats dt{color:var(--text-muted)}
      .msd-stats dd{margin:0;font-weight:700}
    `}</style>
  </div>
}

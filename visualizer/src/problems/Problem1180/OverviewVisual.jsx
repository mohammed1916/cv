export default function OverviewVisual() {
  const runs = [['aaa', 6], ['b', 1]]
  return (
    <figure className="ov1180" aria-label="Count substrings made of a single repeated letter by summing run lengths">
      <style>{`
        .ov1180 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1180 .row { display: flex; gap: 10px; align-items: center; }
        .ov1180 .run { display: flex; gap: 3px; padding: 4px 6px; border-radius: 8px; border: 1px solid var(--border); background: var(--surface2); font-family: ui-monospace, monospace; }
        .ov1180 .run.big { border-color: var(--primary); animation: ov1180-pulse 3.6s ease-in-out infinite; }
        @keyframes ov1180-pulse { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1180 .tri { font-size: 12px; color: var(--primary); }
        .ov1180 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1180 .run.big { animation: none } }
      `}</style>
      <div className="row">{runs.map(([s, n]) => (
        <div className={`run${n > 2 ? ' big' : ''}`} key={s}>{s.split('').map((c, i) => <span key={i}>{c}</span>)}</div>
      ))}</div>
      <div className="tri">a run of length 3 gives 3 + 2 + 1 = 6 substrings</div>
      <div className="note">for each run of equal letters of length n, add n times (n + 1) divided by 2</div>
    </figure>
  )
}

export default function OverviewVisual() {
  const nums = [3, 6, 5, 1, 8]
  const groups = { 0: [3, 6], 1: [1], 2: [5, 8] }
  return (
    <figure className="ov1262" aria-label="Find the largest sum divisible by three by sorting values into remainder groups">
      <style>{`
        .ov1262 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1262 .g { display: grid; grid-template-columns: 70px 1fr; gap: 8px; align-items: center; font-size: 12px; }
        .ov1262 .row { display: flex; gap: 4px; }
        .ov1262 .n { min-width: 26px; text-align: center; padding: 3px 6px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1262 .n.top { border-color: var(--primary); color: var(--primary); animation: ov1262-glow 3.4s ease-in-out infinite; }
        @keyframes ov1262-glow { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1262 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1262 .n.top { animation: none } }
      `}</style>
      {Object.entries(groups).map(([rem, vals]) => (
        <div className="g" key={rem}><span>remainder {rem}</span><div className="row">{vals.map((v, i) => <span key={v} className={`n${i === 0 && rem !== '0' ? ' top' : ''}`}>{v}</span>)}</div></div>
      ))}
      <div className="note">group the values by remainder mod 3; add the best combination that keeps the total's remainder at zero; total {nums.reduce((a, b) => a + b, 0)}</div>
    </figure>
  )
}
